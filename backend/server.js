require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Razorpay = require("razorpay");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 10000;

const required = ["RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET", "FRONTEND_URL"];
for (const name of required) {
  if (!process.env[name]) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

app.use(cors({
  origin: process.env.FRONTEND_URL.split(",").map(v => v.trim()),
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

// Webhooks need the unmodified raw request body for signature verification.
app.post("/api/razorpay/webhook", express.raw({ type: "application/json" }), (req, res) => {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) return res.status(503).send("Webhook secret is not configured.");

  const signature = req.get("X-Razorpay-Signature");
  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(req.body)
    .digest("hex");

  const a = Buffer.from(signature || "", "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(400).send("Invalid webhook signature.");
  }

  // Persist payment events to a database before using webhooks for fulfilment.
  // This starter acknowledges valid events; it does not store customer/payment records.
  res.json({ received: true });
});

app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));

const SERVICE_PRICES = {
  basic: 49900,
  professional: 99900,
  premium: 199900
};

function getPaymentAmount(body) {
  const type = body?.type;

  if (type === "support") {
    const rupees = Number(body.amount);
    if (!Number.isInteger(rupees) || rupees < 10 || rupees > 100000) {
      throw new Error("Support amount must be a whole number between ₹10 and ₹1,00,000.");
    }
    return { amount: rupees * 100, description: "Portfolio support" };
  }

  if (type === "hire") {
    return { amount: 100000, description: "Freelance project advance" };
  }

  if (type === "service" && Object.hasOwn(SERVICE_PRICES, body.packageId)) {
    return {
      amount: SERVICE_PRICES[body.packageId],
      description: `${body.packageId} website service`
    };
  }

  throw new Error("Choose a valid payment option.");
}

app.post("/api/razorpay/create-order", async (req, res) => {
  try {
    const { amount, description } = getPaymentAmount(req.body);
    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: `portfolio_${Date.now()}`,
      notes: { description }
    });

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      description
    });
  } catch (error) {
    res.status(400).json({ error: error.message || "Unable to create payment order." });
  }
});

app.post("/api/razorpay/verify-payment", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ verified: false, error: "Payment details are incomplete." });
  }

  const payload = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(payload)
    .digest("hex");

  const a = Buffer.from(razorpay_signature, "utf8");
  const b = Buffer.from(expected, "utf8");
  const verified = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!verified) {
    return res.status(400).json({ verified: false, error: "Payment signature verification failed." });
  }

  res.json({
    verified: true,
    paymentId: razorpay_payment_id,
    orderId: razorpay_order_id,
    message: "Payment signature verified."
  });
});

app.listen(PORT, () => console.log(`Payment server listening on ${PORT}`));

/*
 * Razorpay checkout integration.
 * Set API_BASE to the URL of your deployed Render backend.
 */
const API_BASE = "https://portfolio-3d-urj5.onrender.com";

async function startPortfolioPayment(choice) {
  try {
    const response = await fetch(`${API_BASE}/api/razorpay/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(choice)
    });
    const order = await response.json();
    if (!response.ok) throw new Error(order.error || "Unable to create order.");

    const checkout = new Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: "Rajat Dongre",
      description: order.description,
      order_id: order.orderId,
      theme: { color: "#3E8E7E" },
      handler: async (payment) => {
        const verify = await fetch(`${API_BASE}/api/razorpay/verify-payment`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payment)
        });
        const result = await verify.json();
        const status = document.getElementById("payment-status");
        if (verify.ok && result.verified) {
          status.textContent = `Payment verified. Thank you! Payment ID: ${result.paymentId}`;
          status.classList.add("is-success");
        } else {
          status.textContent = result.error || "Payment verification failed. Contact Rajat with your payment ID.";
          status.classList.add("is-error");
        }
      },
      modal: { ondismiss: () => {
        const status = document.getElementById("payment-status");
        status.textContent = "Checkout closed. No confirmation was received.";
      }}
    });
    checkout.on("payment.failed", (event) => {
      document.getElementById("payment-status").textContent =
        event.error?.description || "Payment failed. Please try again.";
    });
    checkout.open();
  } catch (error) {
    document.getElementById("payment-status").textContent =
      error.message || "Unable to start payment. Please try again later.";
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-payment]");
  if (!button) return;
  if (button.dataset.payment === "support") {
    const amount = Number(document.getElementById("support-amount").value);
    startPortfolioPayment({ type: "support", amount });
  } else if (button.dataset.payment === "hire") {
    startPortfolioPayment({ type: "hire" });
  } else if (button.dataset.payment === "service") {
    startPortfolioPayment({ type: "service", packageId: button.dataset.package });
  }
});

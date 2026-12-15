# Razorpay setup for this portfolio

The original HTML/CSS/JS and project files are preserved. A `backend/` Node.js service and payment section have been added.

## Payment configuration
- Support: customer-selected whole rupee amount, ₹10–₹100,000.
- Hire advance: ₹1,000.
- Basic: ₹499.
- Professional: ₹999.
- Premium: ₹1,999.

## 1. Deploy backend on Render
Create a **Web Service** from this same GitHub repository:
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Runtime: Node

Set Render environment variables (never commit these):
- `RAZORPAY_KEY_ID` — Test Mode Key ID first
- `RAZORPAY_KEY_SECRET` — matching Test Mode secret
- `FRONTEND_URL` — `https://threed-portfolio-tdii.onrender.com`

Deploy and open `https://YOUR-BACKEND.onrender.com/api/health`; expected response is `{"ok":true}`.

## 2. Connect the frontend
Edit `js/razorpay-checkout.js` and replace `https://YOUR-BACKEND-SERVICE.onrender.com` with the backend Render URL. Commit and push the updated portfolio to GitHub. The existing Render static site should redeploy from its connected repository.

## 3. Test
Keep Test Mode credentials. Test successful and failed checkout, dismiss checkout, and ensure the page reports verified payment only after the backend signature check succeeds.

## Security and production limitations
- Never expose `RAZORPAY_KEY_SECRET` in HTML, browser JavaScript, or GitHub.
- This starter verifies the Checkout signature, but does not persist orders in a database or implement refunds, email receipts, or fulfilment records.
- Before using payments to fulfil services, add durable order/payment storage and configure verified Razorpay webhooks.
- Use Live Mode keys only after account activation/KYC and successful testing.
- The frontend/backend origins must match `FRONTEND_URL`; if you use a custom domain, update it there.

Official guides:
- Razorpay Standard Checkout: https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/
- Razorpay webhooks: https://razorpay.com/docs/webhooks/
- Render web services: https://render.com/docs/web-services

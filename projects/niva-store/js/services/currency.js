window.Niva = window.Niva || {};
const inrFormatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
window.Niva.Currency = { money: (amount) => inrFormatter.format(amount) };

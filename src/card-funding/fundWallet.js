// Service: Card funding (already on PaymentIntents)
// Owning team: Payments squad
const Stripe = require('stripe');

function getStripe() {
  return Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');
}

async function fundWallet(customerId, amountCents, paymentMethodId) {
  const stripe = getStripe();
  const intent = await stripe.paymentIntents.create({
    customer: customerId, amount: amountCents, currency: 'usd', payment_method: paymentMethodId, confirm: true,
    automatic_payment_methods: { enabled: true, allow_redirects: 'never' },
  });
  return { id: intent.id, status: intent.status };
}

module.exports = { fundWallet };

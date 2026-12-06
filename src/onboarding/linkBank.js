// Service: Bank account linking at onboarding
// Owning team: Onboarding squad
const plaid = require('plaid');

function getPlaid() {
  return new plaid.Client({ clientID: process.env.PLAID_CLIENT_ID || 'client_placeholder', secret: process.env.PLAID_SECRET || 'secret_placeholder', env: plaid.environments.sandbox });
}

async function linkBank(publicToken, startDate, endDate) {
  const client = getPlaid();
  const exchanged = await client.exchangePublicToken(publicToken);
  const tx = await client.getTransactions(exchanged.access_token, startDate, endDate, { count: 100 });
  return { itemId: exchanged.item_id, recentTransactions: tx.transactions.length };
}

module.exports = { linkBank };

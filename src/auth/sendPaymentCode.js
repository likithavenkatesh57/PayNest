// Service: Login and payment codes
// Owning team: Identity squad
const axios = require('axios');

const AUTHY = 'https://api.authy.com/protected/json';

async function sendPaymentCode(authyId, token) {
  const headers = { 'X-Authy-API-Key': process.env.AUTHY_API_KEY || 'authy-placeholder' };
  if (!token) {
    const sent = await axios.post(`${AUTHY}/sms/${authyId}`, null, { headers, params: { force: true } });
    return { sent: sent.data.success === true };
  }
  const checked = await axios.get(`${AUTHY}/verify/${token}/${authyId}`, { headers });
  return { verified: checked.data.success === 'true' || checked.data.success === true };
}

module.exports = { sendPaymentCode };

// Service registry: everything this app actually loads in production.
const { linkBank } = require('./onboarding/linkBank');
const { sendPaymentCode } = require('./auth/sendPaymentCode');
const { storeStatement } = require('./statements/storeStatement');
const { emailStatementReady } = require('./statements/emailStatementReady');
const { openSupportCase } = require('./support/openSupportCase');
const { fundWallet } = require('./card-funding/fundWallet');

module.exports = {
  linkBank,
  sendPaymentCode,
  storeStatement,
  emailStatementReady,
  openSupportCase,
  fundWallet,
};

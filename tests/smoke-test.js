// Loads every module and checks its exports. No network calls, no real keys.
const test = require('node:test');
const assert = require('node:assert');

test('src/onboarding/linkBank.js exports linkBank', () => {
  assert.strictEqual(typeof require('../src/onboarding/linkBank').linkBank, 'function');
});

test('src/auth/sendPaymentCode.js exports sendPaymentCode', () => {
  assert.strictEqual(typeof require('../src/auth/sendPaymentCode').sendPaymentCode, 'function');
});

test('src/statements/storeStatement.js exports storeStatement', () => {
  assert.strictEqual(typeof require('../src/statements/storeStatement').storeStatement, 'function');
});

test('src/statements/emailStatementReady.js exports emailStatementReady', () => {
  assert.strictEqual(typeof require('../src/statements/emailStatementReady').emailStatementReady, 'function');
});

test('src/support/openSupportCase.js exports openSupportCase', () => {
  assert.strictEqual(typeof require('../src/support/openSupportCase').openSupportCase, 'function');
});

test('src/card-funding/fundWallet.js exports fundWallet', () => {
  assert.strictEqual(typeof require('../src/card-funding/fundWallet').fundWallet, 'function');
});

test('app registry loads', () => {
  assert.ok(require('../src/app'));
});

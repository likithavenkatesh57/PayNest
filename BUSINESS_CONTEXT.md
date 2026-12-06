# PayNest (Fintech / Payments)

Hypothetical customer environment for VendriftAI business-context testing (round 3). Not a real company. No real customer or patient data.

**Business model:** Digital wallet: bank linking, card funding, 2FA, statements, CRM for support

**Scale:** Growth stage: about 600,000 users

**Systems:** Plaid bank linking, 2FA, AWS statements, statement emails, Salesforce support CRM

**Critical workflows:** Onboarding; login 2FA; statements; support cases

**Dependency on external APIs:** No bank link means no activation; statements are regulated

## Services in this repo

| Service | File | Environment | Owner |
|---|---|---|---|
| Bank account linking at onboarding | `src/onboarding/linkBank.js` | production | Onboarding squad |
| Login and payment codes | `src/auth/sendPaymentCode.js` | production | Identity squad |
| Monthly statements archive (legal retention) | `src/statements/storeStatement.js` | production | Platform + Compliance |
| Statement-ready email | `src/statements/emailStatementReady.js` | production | Platform |
| Support cases created in Salesforce | `src/support/openSupportCase.js` | production | Support Engineering |
| Card funding (already on PaymentIntents) | `src/card-funding/fundWallet.js` | production | Payments squad |

Expected answers live in the test workbook, not in this repo.

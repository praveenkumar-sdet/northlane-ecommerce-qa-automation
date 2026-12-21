# Northlane — E-commerce QA Automation Portfolio

A complete, original synthetic storefront designed to demonstrate customer journey testing, API contracts, browser automation and CI quality gates. No real purchases, card details, employer assets or production metrics are used.

## Customer journeys
Browse, search, category filters, price sorting, inventory filter, product detail, wishlist, registration, invalid and valid login, logout, shopping cart, quantity changes, remove item, promo code, guest checkout gate, delivery details, simulated order placement, order history, responsive mobile view.

## Architecture
```text
storefront.html  →  Node HTTP API (server.mjs)
                    ├─ catalog, session, wishlist
                    ├─ auth, cart, coupon and stock
                    └─ synthetic checkout & orders
contract.test.mjs → native Node API contract checks
cypress/e2e/     → modular Cypress TypeScript customer journeys
cypress/pages/   → reusable page objects
cypress/fixtures/ → synthetic data
cypress/support/ → custom commands and lifecycle hooks
cypress/utils/   → stable selectors and helpers
```

The demo uses process-memory state and synthetic items; restarting resets all orders and accounts. It is not a production commerce or authentication system.

## Run locally
Requires Node.js 22+ and npm. Open this folder in VS Code.
```bash
npm install
npm run test:api
npm start
```
Open http://127.0.0.1:4173. In a second terminal:
```bash
npm run test:e2e
# Interactive:
npm run test:open
```

Synthetic demo account: demo@example.test / Demo123! (never use real credentials or customer data).

## Coverage matrix
| Capability | UI Cypress | API Node |
|---|---|---|
| Search / filters / sort / stock | Yes | Yes |
| Product detail / not found | Yes | Yes |
| Registration / login / logout | Yes | Yes |
| Wishlist / session isolation | Yes | Yes |
| Cart quantities / remove / boundaries | Yes | Yes |
| Coupon apply / invalid / removal | Yes | Yes |
| Guest gate / checkout / order history | Yes | Yes |
| Stock decrement / invalid address | API coverage | Yes |
| Mobile viewport | Yes | N/A |

## Quality and evidence
The previous single-spec implementation passed 8 browser tests and 5 API test groups in GitHub Actions. The modular refactor is verified separately by the latest Actions run. Screenshots and videos are uploaded by the workflow.

## Security and limitations
Demo sessions are local, password hashes use scrypt, and checkout does not request payment information. Production readiness would require persistence, robust session rotation, CSRF controls, rate limiting, access controls, monitoring, accessibility audits and a full threat model.

## AI-assisted engineering
Use AI tools for reviewing requirements, generating additional boundary tests and analyzing failures. The source code and synthetic test cases are original AI-assisted portfolio demonstrations, not work performed for an employer. All AI outputs require human review.

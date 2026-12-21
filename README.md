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
storefront.cy.ts  → Cypress TypeScript customer journeys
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
Local API execution: **5 passed, 0 failed** (catalog, authentication, wishlist isolation, cart/discount boundaries, checkout and order history). JavaScript syntax was checked. Browser execution remains unverified because Cypress/browser binaries were unavailable. Browser execution requires Cypress and a supported browser. Do not claim passing E2E or CI results until the workflow is run. Screenshots and videos are generated on Cypress execution.

## Security and limitations
Demo sessions are local, password hashes use scrypt, and checkout does not request payment information. Production readiness would require persistence, robust session rotation, CSRF controls, rate limiting, access controls, monitoring, accessibility audits and a full threat model.

## AI-assisted engineering
Use AI tools for reviewing requirements, generating additional boundary tests and analyzing failures. The source code and synthetic test cases are original AI-assisted portfolio demonstrations, not work performed for an employer. All AI outputs require human review.

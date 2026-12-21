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
Verified modular regression: **8 Cypress tests and 5 API test groups passed, 0 failed** in [GitHub Actions run #14](https://github.com/praveenkumar-sdet/northlane-ecommerce-qa-automation/actions/runs/50897077714). The workflow uploads Cypress video evidence. See the [Actions tab](https://github.com/praveenkumar-sdet/northlane-ecommerce-qa-automation/actions) for the latest result.

### Cypress test specifications

| Spec | Test scenario | Main assertions |
|---|---|---|
| auth.cy.ts | Invalid credentials, valid login, logout | Invalid error, welcome message, signed-out confirmation |
| auth.cy.ts | New user registration | Unique synthetic email; welcome shows registered name |
| products.cy.ts | Search, no results, category, sort | Matching item count, empty state, audio category count, lowest price item first |
| products.cy.ts | Stock filtering and details | Sold-out add button disabled, out-of-stock item filtered, correct product title |
| products.cy.ts | Wishlist add and remove | Update confirmation, displayed item, empty state after removal |
| cart.cy.ts | Quantity, coupons, removal | Cart count, $58.00 total, invalid coupon, $52.20 discounted total, restored total, empty cart |
| cart.cy.ts | Mobile shopping at 390×844 | Products visible, cart count updates, item in cart |
| checkout.cy.ts | Guest gate and authenticated purchase | Sign-in required, order confirmed, correct product in order history, cart emptied |

### API contract specifications

Native Node tests use separate cookie-backed clients and an ephemeral local server.

| Test group | Key checks |
|---|---|
| Catalog | Six products, search, category sort, stock filter, 404 missing product |
| Authentication | 401 invalid login, 201 registration, 409 duplicate, logout, 200 valid login |
| Wishlist | Add/remove and separate-session isolation |
| Cart | Reject sold-out item, negative/fractional/excess quantities, invalid coupon; correct totals and removal |
| Checkout | 401 guest, 400 missing address, 201 order, total, cart cleared, stock reduced, order history, reject empty checkout |

Cypress focuses on visible customer outcomes; the API suite covers additional negative and boundary conditions. No real payment gateway, physical mobile device, performance benchmark or accessibility audit is included.

## Security and limitations
Demo sessions are local, password hashes use scrypt, and checkout does not request payment information. Production readiness would require persistence, robust session rotation, CSRF controls, rate limiting, access controls, monitoring, accessibility audits and a full threat model.

## AI-assisted engineering
Use AI tools for reviewing requirements, generating additional boundary tests and analyzing failures. The source code and synthetic test cases are original AI-assisted portfolio demonstrations, not work performed for an employer. All AI outputs require human review.

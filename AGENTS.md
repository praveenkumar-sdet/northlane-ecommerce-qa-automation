# Northlane QA engineering instructions

Use these project instructions with Cursor, Claude, GitHub Copilot or other AI coding assistants. All fixtures are synthetic.

## Requirement-to-test workflow
1. Inspect the storefront and API before proposing test cases.
2. Cover happy paths, invalid credentials, invalid quantities, sold-out inventory, invalid coupon, session isolation and guest checkout.
3. Prefer stable data-testid selectors, web-first retryable assertions and isolated sessions; never add arbitrary sleeps to hide race conditions.
4. Use deterministic API assertions and compare subtotal, discount, total and stock after order placement.
5. Run native contract tests and Cypress. Report observed outcomes, not predicted pass counts.
6. Treat AI suggestions as reviewable drafts; never enter real customer data, secrets or payment information.

## Failure triage
Record expected versus actual behavior, failing step, network response, screenshot or video, and reproducibility. Classify product defect, test defect, fixture issue or infrastructure failure. Propose a targeted fix and rerun the failing scenario.

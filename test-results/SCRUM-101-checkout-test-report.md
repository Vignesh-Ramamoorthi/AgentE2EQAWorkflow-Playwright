# SCRUM-101 Checkout Test Execution Report

**Application:** [SauceDemo](https://www.saucedemo.com)  
**Execution date:** 2026-12-13  
**Overall status:** **FAIL** — checkout works on the happy path, but four acceptance/business-rule gaps remain.

## 1. Executive Summary

- **Planned scenarios:** 10
- **Manual scenarios executed:** 10
- **Manual outcome:** 6 pass, 4 fail (including partial failures)
- **Automated executions:** 30 (10 scenarios across Chromium, Firefox, and WebKit)
- **Final automated outcome:** 18 pass, 12 fail
- The same four requirement failures reproduce in all three browser projects. No selector or timing instability was identified.

## 2. Manual Test Results

| Scenario | Result | Observations |
|---|---|---|
| Cart item details, price, and navigation | Fail | Product, description, quantity, unit price, and controls appear. The cart has no cart-level total. |
| Empty-cart checkout prevention | Fail | Checkout from an empty cart navigates to checkout information. |
| Cancel from checkout information | Pass | Cancel returns to the cart and retains the item. |
| Required checkout fields | Pass | Empty submission reports First Name, then Last Name, then Postal Code as missing. |
| Reject malformed customer data | Fail | Punctuation-only names and postal code are accepted and advance to the overview. |
| Order overview and cancellation | Fail (partial) | Item, payment, shipping, subtotal ($29.99), tax ($2.40), and total ($32.39) are correct. Cancel returns to Products, not the cart. |
| Complete order and clear cart | Pass | Confirmation is shown; Back Home returns to Products and the cart is empty. |
| Browser Back from overview | Pass with observation | Back returns to checkout information, but previously entered values are cleared. |
| Direct checkout while signed out | Pass | Redirects to the login page. |
| Mobile checkout at 390×844 | Pass | Cart, information, and overview remained usable; measured document width did not exceed viewport width. |

### Evidence

Screenshots are retained locally under `evidence/manual/`. The GitHub MCP file-push operation accepts text contents only, so binary screenshots are not included in the remote commit.

- Cart review: `evidence/manual/cart-review.png`
- Required-field error: `evidence/manual/required-field-error.png`
- Malformed-data overview: `evidence/manual/order-overview-invalid-data.png`
- Mobile checkout information: `evidence/manual/mobile-checkout-info.png`
- Mobile order overview: `evidence/manual/mobile-order-overview.png`
- Order confirmation: `evidence/manual/order-confirmation.png`

## 3. Automated Test Results

### Initial Chromium run

| Result | Count |
|---|---:|
| Passed | 7 |
| Failed | 3 |
| Total | 10 |

The initial failures were empty-cart checkout, malformed input validation, and overview cancellation. During coverage review, the missing cart-level total requirement was added to the plan and cart test.

### Final cross-browser run

Command: `npx playwright test tests/saucedemo-checkout --reporter=list --workers=3`

| Browser project | Passed | Failed | Total |
|---|---:|---:|---:|
| Chromium | 6 | 4 | 10 |
| Firefox | 6 | 4 | 10 |
| WebKit | 6 | 4 | 10 |
| **Total** | **18** | **12** | **30** |

| Test scenario | Result in each browser |
|---|---|
| Cart review and total | Fail — missing cart-level total |
| Empty-cart checkout | Fail — checkout proceeds |
| Checkout-information cancellation | Pass |
| Required fields | Pass |
| Malformed data | Fail — invalid values proceed |
| Order overview and cancellation | Fail — Cancel returns to Products |
| Order completion and cart clearing | Pass |
| Browser Back navigation | Pass |
| Signed-out checkout access | Pass |
| Mobile checkout | Pass |

### Healing activity

The configured healer-agent task could not start in this session (tool returned “The requested model is not supported”). The failing tests were triaged against manual observations and are genuine application mismatches, not automation issues. Their assertions were preserved rather than weakened. No auto-healing changes were made; final results are therefore still 18 passed and 12 failed.

## 4. Defects Log

### QA-101-001 — Cart does not display a cart-level total

- **Severity:** Medium
- **Acceptance criteria:** AC1
- **Description:** The cart displays the backpack unit price ($29.99) but no total calculation for the cart.
- **Steps to reproduce:** Sign in, add Sauce Labs Backpack, and open the cart.
- **Expected:** A cart-level total of $29.99 is visible for this one-item cart.
- **Actual:** Only the item unit price is shown.
- **Evidence:** `evidence/manual/cart-review.png` (local workspace)
- **Environment:** SauceDemo, tested in Chromium, Firefox, and WebKit.

### QA-101-002 — Empty cart can proceed to checkout

- **Severity:** High
- **Business rule:** Cart cannot be empty when proceeding to checkout.
- **Description:** Checkout is available and navigates to checkout information after the last item is removed.
- **Steps to reproduce:** Sign in, add an item, open the cart, remove the item, and select Checkout.
- **Expected:** Checkout is blocked with an appropriate message or disabled control.
- **Actual:** The checkout information page opens.
- **Evidence:** Automated failure output in `test-results/` (generated and ignored by Git).
- **Environment:** SauceDemo, Chromium, Firefox, and WebKit.

### QA-101-003 — Malformed checkout values are accepted

- **Severity:** Medium
- **Acceptance criteria:** AC5
- **Description:** Punctuation-only values are accepted for first name, last name, and postal code.
- **Steps to reproduce:** Enter `!!!`, `@@@`, and `!!!` in the three required fields, then select Continue.
- **Expected:** An appropriate validation error is shown and the user cannot proceed.
- **Actual:** The order overview opens without a validation error.
- **Evidence:** `evidence/manual/order-overview-invalid-data.png` (local workspace)
- **Environment:** SauceDemo, Chromium, Firefox, and WebKit.

### QA-101-004 — Overview Cancel does not return to the cart

- **Severity:** Medium
- **Business rule:** Users can cancel checkout at any step and return to the cart.
- **Description:** Cancel on checkout information returns to the cart, but Cancel on the overview navigates to Products.
- **Steps to reproduce:** Add an item, enter valid checkout information, continue to the overview, and select Cancel.
- **Expected:** The cart page opens with the item retained.
- **Actual:** The products page opens; the item remains in the cart.
- **Evidence:** Manual browser observation and automated failure output in `test-results/`.
- **Environment:** SauceDemo, Chromium, Firefox, and WebKit.

## 5. Test Coverage Analysis

| Requirement | Coverage | Status |
|---|---|---|
| AC1 — Cart review, item details, total, navigation | Manual and automated | Item details and navigation pass; cart-level total is missing. |
| AC2 — Checkout information and mandatory fields | Manual and automated | Covered; all three missing-field messages pass. |
| AC3 — Overview, item/payment/shipping, totals, Cancel | Manual and automated | Overview details and arithmetic pass; Cancel destination fails. |
| AC4 — Confirmation and Back Home | Manual and automated | Pass; cart clears after completion. |
| AC5 — Invalid data validation | Manual and automated | Fails; malformed values are accepted. |
| Business rule — Login required | Manual and automated | Pass. |
| Business rule — Non-empty cart required | Manual and automated | Fails. |
| Business rule — Confirmation clears cart | Manual and automated | Pass. |
| Business rule — Cancel returns to cart | Manual and automated | Partial; checkout-information Cancel passes, overview Cancel fails. |
| Technical note — Mobile responsiveness | Manual and automated | Pass at 390×844; no horizontal overflow measured. |
| Technical note — Browser Back behavior | Manual and automated | Navigation returns to checkout information; entered values are cleared. |

All acceptance criteria have at least one test. Remaining coverage opportunities include multi-item cart totals and additional boundary inputs for names and postal codes.

## 6. Summary and Recommendations

The happy path is functional across Chromium, Firefox, and WebKit, including required-field feedback, order totals, successful confirmation, and cart clearing. Overall quality is **not acceptable for SCRUM-101 sign-off** until the four logged requirement gaps are resolved.

Recommended next steps:

1. Add and display a cart-level total.
2. Block checkout for an empty cart.
3. Validate malformed checkout values before allowing progression.
4. Make overview cancellation return to the cart.
5. Decide whether browser Back should preserve form entries; currently it clears them.
6. Re-run the cross-browser suite after application fixes.

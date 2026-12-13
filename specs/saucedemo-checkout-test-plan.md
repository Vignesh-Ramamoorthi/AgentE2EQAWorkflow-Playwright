# SCRUM-101 SauceDemo Checkout Test Plan

## Application Overview

Validate the SauceDemo checkout from cart review through order confirmation against SCRUM-101 acceptance criteria and business rules. Application: https://www.saucedemo.com. Test account: standard_user / secret_sauce. Unless stated otherwise, sign in, add Sauce Labs Backpack ($29.99), and start each scenario from a clean cart. Browser targets: Chromium, Firefox, and WebKit; include mobile viewport checks.

## Test Scenarios

### 1. Cart review and navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. should show the added product details and allow continuing shopping or checkout

**File:** `tests/saucedemo-checkout/cart-review.spec.ts`

**Steps:**
  1. Sign in as standard_user / secret_sauce and add Sauce Labs Backpack to the cart.
    - expect: The products page is displayed and the cart badge shows 1.
  2. Open the cart.
    - expect: The cart shows Sauce Labs Backpack, its description, unit price $29.99, and quantity 1.
    - expect: A cart-level total for the one-item cart is displayed as $29.99.
    - expect: Continue Shopping and Checkout controls are available.
  3. Choose Continue Shopping.
    - expect: The products page is displayed.
  4. Open the cart again and choose Checkout.
    - expect: The checkout information page is displayed.

#### 1.2. should prevent checkout when the cart is empty

**File:** `tests/saucedemo-checkout/empty-cart.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open the cart, and remove the item.
    - expect: The cart is empty and its item count is zero.
  2. Attempt to proceed to checkout from the empty cart.
    - expect: Checkout cannot proceed with no items; the page remains in the cart or provides a clear empty-cart validation message.

#### 1.3. should return to the cart when checkout is cancelled from the information page

**File:** `tests/saucedemo-checkout/cancel-checkout.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open the cart, choose Checkout, then choose Cancel.
    - expect: The cart page is displayed and the item remains in the cart.

### 2. Checkout information validation

**Seed:** `tests/seed.spec.ts`

#### 2.1. should identify each missing required checkout field

**File:** `tests/saucedemo-checkout/required-fields.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open Checkout, and submit with all three fields blank.
    - expect: An error identifies First Name as required and the page does not advance.
  2. Enter a first name only and submit again.
    - expect: An error identifies Last Name as required and the page does not advance.
  3. Enter a last name and leave Zip/Postal Code blank, then submit.
    - expect: An error identifies the postal code as required and the page does not advance.

#### 2.2. should reject malformed checkout information

**File:** `tests/saucedemo-checkout/invalid-data.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open Checkout, and enter punctuation-only names and a malformed postal code such as '!!!'.
    - expect: Invalid data is rejected with a clear validation message and the flow does not advance, as required by AC5. Record any acceptance of malformed values as a defect against the story.
  2. Replace values with valid First Name, Last Name, and postal code, then continue.
    - expect: The checkout overview is displayed.

### 3. Order overview and completion

**Seed:** `tests/seed.spec.ts`

#### 3.1. should show order items, payment, shipping, subtotal, tax, and total

**File:** `tests/saucedemo-checkout/order-overview.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open Checkout, enter QA Tester and postal code 12345, then continue.
    - expect: The overview shows the product, quantity, and price.
    - expect: Payment and shipping information are shown.
    - expect: Subtotal equals $29.99, tax is $2.40, and total equals $32.39 for the single backpack.
  2. Choose Cancel.
    - expect: The cart page is displayed and the item remains in the cart.

#### 3.2. should confirm the order and clear the cart

**File:** `tests/saucedemo-checkout/order-completion.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, enter valid checkout details, continue to the overview, and choose Finish.
    - expect: The confirmation page is displayed with a success message.
    - expect: A Back Home button is available.
  2. Choose Back Home, then open the cart.
    - expect: The products page is displayed and the cart is empty.

#### 3.3. should preserve checkout navigation when using browser back

**File:** `tests/saucedemo-checkout/browser-back.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open Checkout, enter valid details, and continue to the overview.
    - expect: The checkout overview is displayed.
  2. Use browser Back.
    - expect: The checkout information page is displayed without losing the previously entered values, or the application gives a clear consistent navigation result.

### 4. Access and responsive behavior

**Seed:** `tests/seed.spec.ts`

#### 4.1. should require login to access checkout

**File:** `tests/saucedemo-checkout/checkout-access.spec.ts`

**Steps:**
  1. While signed out, navigate directly to the checkout information URL https://www.saucedemo.com/checkout-step-one.html.
    - expect: The user is redirected to login or otherwise prevented from accessing checkout.

#### 4.2. should keep checkout usable at a mobile viewport

**File:** `tests/saucedemo-checkout/mobile-checkout.spec.ts`

**Steps:**
  1. Set a mobile viewport, sign in, add Sauce Labs Backpack, and navigate through checkout information and overview.
    - expect: The cart and checkout fields and controls remain visible, usable, and free from horizontal overflow.

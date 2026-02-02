# Playwright Automation - Client Application Tests

## Overview

Complete Playwright test automation for **Rahul Shetty Academy Client** application based on manual test cases from `manual-testcases.md`.

**Base URL:** https://rahulshettyacademy.com/client

---

## 📦 Deliverables

### 1. **Page Objects** (5 files in `pageobjects/`)

#### ClientLoginPage.js
- Email and password input locators
- Login button and logout button locators
- Methods: `navigateTo()`, `login()`, `verifyLoginSuccess()`
- Auto-waits for dashboard navigation after login

#### ProductsPage.js
- Product grid locators
- Methods: `waitForProductsToLoad()`, `searchProduct()`, `addProductToCart()`, `isProductVisible()`
- Cart icon interaction
- Waits for network idle and product visibility

#### CartPageClient.js
- Cart container and product list locators
- Methods: `isProductInCart()`, `clickCheckout()`, `removeProductFromCart()`
- Cart total calculation
- Network idle waits

#### CheckoutPageClient.js
- Country input and dropdown locators
- Place Order button
- Order ID extraction logic
- Methods: `enterCountry()`, `selectCountryFromDropdown()`, `clickPlaceOrder()`, `verifyOrderConfirmation()`

#### OrdersPage.js
- Orders list and search input locators
- Methods: `navigateTo()`, `waitForOrdersToLoad()`, `searchOrderById()`, `verifyOrderExists()`
- Order details retrieval
- Order click navigation

---

### 2. **Test Files** (4 files in `tests/`)

#### clientLogin.spec.js
```
TC_LOGIN_001 - Valid Login with Credentials
- Email: surajkadam@gmail.com
- Password: Practice@123
- Assertions: Dashboard redirected, logout visible

TC_LOGIN_002 - Invalid Password Login
- Uses wrong password
- Assertions: Login fails, remains on login page
```

#### clientCart.spec.js
```
TC_CART_001 - Add Product to Cart
- Product: ZARA COAT 3
- Steps: Search → Add to Cart → View Cart
- Assertions: Product visible in cart
```

#### clientOrder.spec.js
```
TC_ORDER_001 - Place Order Successfully
- Prerequisites: Product added to cart
- Steps: Checkout → Enter Country → Select Country → Place Order
- Assertions: Order confirmation visible, Order ID generated
```

#### clientOrderHistory.spec.js
```
TC_ORDER_002 - Verify Order in Order History
- Prerequisites: Order placed successfully
- Steps: Navigate to Orders → Search by Order ID
- Assertions: Order listed in history with correct ID and details
```

---

### 3. **Test Data** (`testdata/testdata.js`)

```javascript
export const testData = {
  login: {
    validEmail: 'surajkadam@gmail.com',
    validPassword: 'Practice@123',
    invalidPassword: 'WrongPassword123'
  },
  products: {
    productName: 'ZARA COAT 3'
  },
  checkout: {
    country: 'India'
  },
  baseURL: 'https://rahulshettyacademy.com/client'
};
```

---

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Run All Client Tests
```bash
npx playwright test tests/client*.spec.js
```

### Run Specific Test
```bash
npx playwright test tests/clientLogin.spec.js --headed
npx playwright test tests/clientCart.spec.js --headed
npx playwright test tests/clientOrder.spec.js --headed
npx playwright test tests/clientOrderHistory.spec.js --headed
```

### Run by Test ID
```bash
npx playwright test -g "TC_LOGIN_001"
npx playwright test -g "TC_CART_001"
npx playwright test -g "TC_ORDER_001"
npx playwright test -g "TC_ORDER_002"
```

### Debug Mode
```bash
npx playwright test --debug
```

### View Report
```bash
npx playwright show-report
```

---

## ✨ Key Features

### Auto-Wait Strategies
- ✅ `waitForLoadState('networkidle')` - Wait for network requests
- ✅ `waitForURL()` - Wait for navigation to specific URL
- ✅ `waitFor({ state: 'visible' })` - Wait for element visibility
- ✅ Implicit waits on all element actions

### Error Handling
- ✅ Try-catch blocks for flexible selector fallbacks
- ✅ `.catch(() => false)` for optional waits
- ✅ Timeout handling with custom timeout values

### Assertions
- ✅ `expect().toBeTruthy()` - Boolean assertions
- ✅ `expect().toBeVisible()` - Visibility checks
- ✅ `expect(page.url()).toContain()` - URL validation
- ✅ Content validation via `.textContent()`

### Page Object Model
- ✅ Single locator definition, multiple test usage
- ✅ Reusable methods for common actions
- ✅ Clear separation of concerns
- ✅ Easy to maintain and scale

---

## 📊 Test Coverage

| Test Case | File | Status |
|-----------|------|--------|
| TC_LOGIN_001 | clientLogin.spec.js | ✓ Created |
| TC_LOGIN_002 | clientLogin.spec.js | ✓ Created |
| TC_CART_001 | clientCart.spec.js | ✓ Created |
| TC_ORDER_001 | clientOrder.spec.js | ✓ Created |
| TC_ORDER_002 | clientOrderHistory.spec.js | ✓ Created |

---

## 🔍 Locator Strategies Used

1. **Role-based:** `getByRole('button', { name: 'Login' })`
2. **Placeholder:** `locator('input[placeholder*="email"]')`
3. **Type-based:** `locator('input[type="email"]')`
4. **Text-based:** `locator('text=/Order Placed/i')`
5. **Class-based:** `locator('[class*="cart"]')`
6. **XPath:** `locator('xpath=ancestor::div')`

---

## 📝 Configuration

**playwright.config.js** settings:
- Timeout: 60000ms
- Headless: false (visible browser)
- Reporters: HTML report
- Trace: on-first-retry
- Fully Parallel: false (sequential execution)

---

## 🎯 Next Steps / Enhancements

1. Add API testing for backend validation
2. Implement test fixtures for setup/teardown
3. Add visual regression testing
4. Create custom assertions library
5. Add cross-browser testing matrix
6. Implement data-driven testing with multiple datasets
7. Add performance monitoring
8. Create Allure or custom reporting

---

## 📚 References

- **Playwright Docs:** https://playwright.dev/docs/intro
- **Test Data:** See `testdata/testdata.js`
- **Detailed README:** See `CLIENT_TESTS_README.md`

---

**Created:** January 2026
**Framework:** Playwright + JavaScript
**Base URL:** https://rahulshettyacademy.com/client

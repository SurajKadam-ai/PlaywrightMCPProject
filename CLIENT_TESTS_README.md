# Playwright Test Automation - Rahul Shetty Academy Client

## Project Structure

```
PlaywrightMCPProject/
├── pageobjects/
│   ├── ClientLoginPage.js          # Login page object
│   ├── ProductsPage.js             # Products/Dashboard page object
│   ├── CartPageClient.js           # Shopping cart page object
│   ├── CheckoutPageClient.js       # Checkout page object
│   ├── OrdersPage.js               # Order history page object
│   ├── LoginPage.js                # (Legacy) Practice page login
│   ├── ShopPage.js                 # (Legacy) Practice page shop
│   ├── CartPage.js                 # (Legacy) Practice page cart
│   └── ...
├── tests/
│   ├── clientLogin.spec.js         # Login tests (TC_LOGIN_001, TC_LOGIN_002)
│   ├── clientCart.spec.js          # Cart tests (TC_CART_001)
│   ├── clientOrder.spec.js         # Order placement tests (TC_ORDER_001)
│   ├── clientOrderHistory.spec.js  # Order history tests (TC_ORDER_002)
│   └── ...
├── testdata/
│   └── testdata.js                 # Test data and credentials
├── playwright.config.js            # Playwright configuration
└── package.json
```

## Test Cases

### TC_LOGIN_001 - Valid Login
- **URL:** https://rahulshettyacademy.com/client/#/auth/login
- **Credentials:** surajkadam@gmail.com / Practice@123
- **Steps:** Enter email, password, click Login
- **Assertions:** Dashboard loaded, logout button visible
- **File:** `tests/clientLogin.spec.js`

### TC_LOGIN_002 - Invalid Password Login
- **Credentials:** Valid email with wrong password
- **Steps:** Enter email, invalid password, click Login
- **Assertions:** Login fails, remains on login page
- **File:** `tests/clientLogin.spec.js`

### TC_CART_001 - Add Product to Cart
- **Precondition:** User is logged in
- **Product:** ZARA COAT 3
- **Steps:** Search product, click "Add to Cart", open cart
- **Assertions:** Product visible in cart
- **File:** `tests/clientCart.spec.js`

### TC_ORDER_001 - Place Order Successfully
- **Precondition:** Product in cart
- **Steps:** Checkout, select country (India), place order
- **Assertions:** Order confirmation visible, Order ID generated
- **File:** `tests/clientOrder.spec.js`

### TC_ORDER_002 - Verify Order in Order History
- **Precondition:** Order placed successfully
- **Steps:** Navigate to Orders, search order by ID
- **Assertions:** Order listed in history with correct ID
- **File:** `tests/clientOrderHistory.spec.js`

## Running Tests

### Run All Tests
```bash
npx playwright test
```

### Run Specific Test File
```bash
npx playwright test tests/clientLogin.spec.js
npx playwright test tests/clientCart.spec.js
npx playwright test tests/clientOrder.spec.js
npx playwright test tests/clientOrderHistory.spec.js
```

### Run Specific Test by Name
```bash
npx playwright test -g "TC_LOGIN_001"
npx playwright test -g "TC_CART_001"
```

### Run in Headed Mode (See Browser)
```bash
npx playwright test --headed
npx playwright test tests/clientLogin.spec.js --headed
```

### Run in Debug Mode
```bash
npx playwright test --debug
```

### Run with Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### View Test Report
```bash
npx playwright show-report
```

## Page Object Model Benefits

1. **Reusability:** Locators defined once, used in multiple tests
2. **Maintainability:** Update selectors in one place
3. **Readability:** Test logic is clear and concise
4. **Scalability:** Easy to add new page objects and tests

## Best Practices Implemented

✅ **Auto-waits:** Playwright waits for elements to be visible/ready
✅ **Explicit Waits:** `waitForLoadState()`, `waitForURL()` for navigation
✅ **Error Handling:** Try-catch blocks for flexible selectors
✅ **Assertions:** Using `expect()` for verifications
✅ **Test Data:** Centralized in `testdata/testdata.js`
✅ **Page Objects:** One class per page with reusable methods
✅ **Descriptive Names:** Test cases and methods clearly named
✅ **Timeout Management:** Appropriate timeouts for different operations

## Configuration

Edit `playwright.config.js` to customize:
- Browser: chromium, firefox, webkit
- Headless/headed mode
- Timeout duration (default: 60000ms)
- Screenshot/trace capture
- Reporter type

## Test Data

All credentials and test data are in `testdata/testdata.js`:
```javascript
{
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
}
```

## Troubleshooting

### Tests Timeout
- Increase timeout in `playwright.config.js`
- Check if selectors are correct (use `--debug` mode)
- Verify network connectivity

### Selector Not Found
- Run with `--debug` flag to inspect elements
- Use Playwright Inspector: `npx playwright codegen`
- Check if page loaded completely with `waitForLoadState()`

### Flaky Tests
- Add explicit waits before interactions
- Use `{ force: true }` for stubborn clicks
- Wait for network to be idle: `waitForLoadState('networkidle')`

## Further Enhancements

- Add test fixtures for common setup/teardown
- Implement Page Object base class
- Add API testing for backend validation
- Create custom assertions
- Add visual regression testing
- Implement cross-browser testing matrix

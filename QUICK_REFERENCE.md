# Quick Reference - Client Application Tests

## File Structure Overview

```
pageobjects/
├── ClientLoginPage.js         → Login & Authentication
├── ProductsPage.js            → Browse & Add Products
├── CartPageClient.js          → Shopping Cart
├── CheckoutPageClient.js      → Order Checkout
└── OrdersPage.js              → Order History

tests/
├── clientLogin.spec.js        → Login Tests
├── clientCart.spec.js         → Cart Tests
├── clientOrder.spec.js        → Order Tests
└── clientOrderHistory.spec.js → Order History Tests

testdata/
└── testdata.js                → Credentials & Test Data
```

## Run Commands Cheat Sheet

| Command | Purpose |
|---------|---------|
| `npx playwright test tests/client*.spec.js` | Run all client tests |
| `npx playwright test tests/clientLogin.spec.js --headed` | Run login tests (visible) |
| `npx playwright test -g "TC_LOGIN_001"` | Run specific test by name |
| `npx playwright test --debug` | Debug mode with inspector |
| `npx playwright test --headed` | Run all tests in headed mode |
| `npx playwright show-report` | View HTML test report |
| `npx playwright codegen https://rahulshettyacademy.com/client` | Record new test |

## Page Object Methods

### ClientLoginPage
```javascript
await loginPage.navigateTo()              // Go to login page
await loginPage.enterEmail(email)         // Fill email field
await loginPage.enterPassword(password)   // Fill password field
await loginPage.clickLogin()              // Click login button
await loginPage.login(email, password)    // Complete login flow
await loginPage.verifyLoginSuccess()      // Check if logged in
await loginPage.isLogoutButtonVisible()   // Check logout visibility
```

### ProductsPage
```javascript
await productsPage.waitForProductsToLoad()           // Wait for page ready
await productsPage.isProductVisible(productName)    // Check product exists
await productsPage.addProductToCart(productName)    // Add to cart
await productsPage.clickCartIcon()                  // Open cart
```

### CartPageClient
```javascript
await cartPage.waitForCartToLoad()                  // Wait for cart page
await cartPage.isProductInCart(productName)        // Check product in cart
await cartPage.clickCheckout()                     // Go to checkout
await cartPage.getCartTotal()                      // Get total amount
```

### CheckoutPageClient
```javascript
await checkoutPage.waitForCheckoutToLoad()         // Wait for checkout
await checkoutPage.enterCountry(country)           // Enter country
await checkoutPage.selectCountryFromDropdown()     // Select suggestion
await checkoutPage.clickPlaceOrder()               // Place order
await checkoutPage.verifyOrderConfirmation()       // Check confirmation
await checkoutPage.getOrderId()                    // Extract order ID
```

### OrdersPage
```javascript
await ordersPage.navigateTo()              // Go to orders page
await ordersPage.waitForOrdersToLoad()     // Wait for orders list
await ordersPage.searchOrderById(id)       // Search order
await ordersPage.verifyOrderExists(id)     // Check if order exists
await ordersPage.getOrderDetails(id)       // Get order details
```

## Test Data

```javascript
Email:    surajkadam@gmail.com
Password: Practice@123
Product:  ZARA COAT 3
Country:  India
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| **Timeout error** | Increase timeout in config or add explicit waits |
| **Element not found** | Use `--debug` mode to inspect selectors |
| **Flaky tests** | Add `waitForLoadState('networkidle')` |
| **Slow tests** | Run with `--workers=1` for sequential execution |
| **Test fails randomly** | Add explicit waits before interactions |

## Assertion Examples

```javascript
// URL checks
expect(page.url()).toContain('dashboard');

// Boolean checks
expect(productInCart).toBeTruthy();
expect(confirmationVisible).toBeTruthy();

// Text/Content checks
expect(orderDetails).toContain(orderId);

// Element visibility
await expect(loginPage.emailInput).toBeVisible();
```

## Debugging

### Run Single Test in Debug Mode
```bash
npx playwright test tests/clientLogin.spec.js --debug
```

### Record New Test
```bash
npx playwright codegen https://rahulshettyacademy.com/client/#/auth/login
```

### View Trace
```bash
npx playwright show-trace trace.zip
```

## Tips & Tricks

1. **Use `force: true`** for stubborn clicks
   ```javascript
   await button.click({ force: true });
   ```

2. **Wait for Network** before assertions
   ```javascript
   await page.waitForLoadState('networkidle');
   ```

3. **Screenshot on Failure** (auto in config)
   ```javascript
   await page.screenshot({ path: 'debug.png' });
   ```

4. **Timeout for Waits**
   ```javascript
   await element.waitFor({ state: 'visible', timeout: 10000 });
   ```

5. **Pause Execution** in debug
   ```javascript
   await page.pause();
   ```

## Browser Config

Edit `playwright.config.js`:
- Change `headless: true` for hidden mode
- Adjust `timeout: 60000` for slower networks
- Add `workers: 1` for single-threaded execution

## Environment Variables

If needed, create `.env` file:
```bash
BASE_URL=https://rahulshettyacademy.com/client
EMAIL=surajkadam@gmail.com
PASSWORD=Practice@123
```

Then use:
```javascript
const baseUrl = process.env.BASE_URL;
```

---

**Quick Help:** Run `npx playwright --help` for all Playwright CLI options

# Parameterized Tests Guide

## Overview
Parameterized tests allow you to run the same test scenario with different data inputs without duplicating test code. This is perfect for testing multiple products with the same order flow.

## How It Works

### 1. Test Data Setup
In `testdata.js`, add an array of products to test:

```javascript
productsToTest: [
    { productName: 'ZARA COAT 3', quantity: 1 },
    { productName: 'ADIDAS ORIGINAL', quantity: 1 },
    { productName: 'IPhone 13 Pro', quantity: 1 }
]
```

### 2. Parameterized Test Implementation
In your test file (e.g., `clientOrder.spec.js`):

```javascript
test.describe('TC_ORDER_PARAMETERIZED: Place Order with Multiple Products', () => {
    testData.productsToTest.forEach((productData) => {
        test(`Place Order Successfully - ${productData.productName}`, async ({ page }) => {
            // Use productData.productName in your test
            await productsPage.addProductToCart(productData.productName);
            // ... rest of test code
        });
    });
});
```

## Running Parameterized Tests

### Run all parameterized order tests:
```bash
npx playwright test clientOrder.spec.js
```

### Run only parameterized tests:
```bash
npx playwright test clientOrder.spec.js --grep "PARAMETERIZED"
```

### Run specific product test:
```bash
npx playwright test clientOrder.spec.js --grep "ZARA COAT 3"
```

### Run with specific number of workers:
```bash
npx playwright test clientOrder.spec.js --workers=1
```

## Expected Test Names

When you run parameterized tests with 3 products, you'll see:
- ✅ TC_ORDER_001: Place Order Successfully (single product - original test)
- ✅ Place Order Successfully - ZARA COAT 3
- ✅ Place Order Successfully - ADIDAS ORIGINAL
- ✅ Place Order Successfully - IPhone 13 Pro

Total: 4 tests (1 original + 3 parameterized)

## Advantages

1. **No Code Duplication** - Write test logic once, run with multiple products
2. **Easy Maintenance** - Update test logic in one place
3. **Scalability** - Add more products to test array, tests run automatically
4. **Clear Reporting** - Each product gets its own test result in the report
5. **Parallel Execution** - Tests run in parallel with configured workers

## Adding More Products

Simply add to the `productsToTest` array in `testdata.js`:

```javascript
productsToTest: [
    { productName: 'ZARA COAT 3', quantity: 1 },
    { productName: 'ADIDAS ORIGINAL', quantity: 1 },
    { productName: 'IPhone 13 Pro', quantity: 1 },
    { productName: 'NEW PRODUCT NAME', quantity: 2 }  // Add here
]
```

The test will automatically run for all products!

## Using Different Data Per Product

You can also parameterize checkout data:

```javascript
productsToTest: [
    { 
        productName: 'ZARA COAT 3', 
        quantity: 1, 
        country: 'India' 
    },
    { 
        productName: 'ADIDAS ORIGINAL', 
        quantity: 2, 
        country: 'United States' 
    }
]
```

Then in test:
```javascript
await checkoutPage.selectCountryFromDropdown(productData.country);
```

## Tips

- Keep test data in centralized location (testdata.js)
- Use meaningful product names in test output
- Test with realistic product combinations
- Monitor parallel test execution for performance
- Use `--workers=1` for debugging a specific product

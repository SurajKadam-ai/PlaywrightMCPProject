import { test, expect } from '@playwright/test';
import { ClientLoginPage } from '../pageobjects/ClientLoginPage';
import { ProductsPage } from '../pageobjects/ProductsPage';
import { CartPageClient } from '../pageobjects/CartPageClient';
import { CheckoutPageClient } from '../pageobjects/CheckoutPageClient';
import { testData } from '../testdata/testdata';

// TC_ORDER_001 – Place Order Successfully
test('TC_ORDER_001: Place Order Successfully', async ({ page }) => {
    const loginPage = new ClientLoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPageClient(page);
    const checkoutPage = new CheckoutPageClient(page);

    // Precondition: User is logged in
    await loginPage.navigateTo();
    await loginPage.login(testData.login.validEmail, testData.login.validPassword);

    // Verify logged in successfully
    const loginSuccessful = await loginPage.verifyLoginSuccess();
    expect(loginSuccessful).toBeTruthy();

    // Add product to cart
    await productsPage.waitForProductsToLoad();
    const productVisible = await productsPage.isProductVisible(testData.products.productName);
    expect(productVisible).toBeTruthy();

    await productsPage.addProductToCart(testData.products.productName);
    await productsPage.clickCartIcon();

    // Verify product in cart
    await cartPage.waitForCartToLoad();
    const productInCart = await cartPage.isProductInCart(testData.products.productName);
    expect(productInCart).toBeTruthy();

    // Step 1: Click Checkout
    await cartPage.clickCheckout();

    // Wait for checkout page to load
    await checkoutPage.waitForCheckoutToLoad();

    // Step 2: Enter partial country code (e.g., "IND") to trigger auto-suggest
    await checkoutPage.enterCountry('IND');

    // Step 3: Select "India" from the auto-suggested dropdown
    await checkoutPage.selectCountryFromDropdown('India');

    // Step 4: Click Place Order
    await checkoutPage.clickPlaceOrder();

    // Expected Result: Order confirmation message should be displayed
    const confirmationVisible = await checkoutPage.verifyOrderConfirmation();
    expect(confirmationVisible).toBeTruthy();

    // Expected Result: Order ID should be generated
    const orderId = await checkoutPage.getOrderId();
    expect(orderId).toBeTruthy();
    expect(orderId.length).toBeGreaterThan(0);
});

// PARAMETERIZED TEST – Place Order with Multiple Products
test.describe('TC_ORDER_PARAMETERIZED: Place Order with Multiple Products', () => {
    testData.productsToTest.forEach((productData) => {
        test(`Place Order Successfully - ${productData.productName}`, async ({ page }) => {
            const loginPage = new ClientLoginPage(page);
            const productsPage = new ProductsPage(page);
            const cartPage = new CartPageClient(page);
            const checkoutPage = new CheckoutPageClient(page);

            // Precondition: User is logged in
            await loginPage.navigateTo();
            await loginPage.login(testData.login.validEmail, testData.login.validPassword);

            // Verify logged in successfully
            const loginSuccessful = await loginPage.verifyLoginSuccess();
            expect(loginSuccessful).toBeTruthy();

            // Add product to cart
            await productsPage.waitForProductsToLoad();
            const productVisible = await productsPage.isProductVisible(productData.productName);
            expect(productVisible).toBeTruthy();

            await productsPage.addProductToCart(productData.productName);
            await productsPage.clickCartIcon();

            // Verify product in cart
            await cartPage.waitForCartToLoad();
            const productInCart = await cartPage.isProductInCart(productData.productName);
            expect(productInCart).toBeTruthy();

            // Step 1: Click Checkout
            await cartPage.clickCheckout();

            // Wait for checkout page to load
            await checkoutPage.waitForCheckoutToLoad();

            // Step 2 & 3: Enter country code and select from dropdown (parameterized)
            await checkoutPage.searchCountryAndSelect(productData.countryCode, productData.countryName);

            // Step 4: Click Place Order
            await checkoutPage.clickPlaceOrder();

            // Verify order confirmation
            const confirmationVisible = await checkoutPage.verifyOrderConfirmation();
            expect(confirmationVisible).toBeTruthy();

            // Verify order ID is generated
            const orderId = await checkoutPage.getOrderId();
            expect(orderId).toBeTruthy();
            expect(orderId.length).toBeGreaterThan(0);
        });
    });
});

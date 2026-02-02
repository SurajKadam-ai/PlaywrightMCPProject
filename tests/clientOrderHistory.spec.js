import { test, expect } from '@playwright/test';
import { ClientLoginPage } from '../pageobjects/ClientLoginPage';
import { ProductsPage } from '../pageobjects/ProductsPage';
import { CartPageClient } from '../pageobjects/CartPageClient';
import { CheckoutPageClient } from '../pageobjects/CheckoutPageClient';
import { OrdersPage } from '../pageobjects/OrdersPage';
import { testData } from '../testdata/testdata';

// TC_ORDER_002 – Verify Order in Order History
test('TC_ORDER_002: Verify Order in Order History', async ({ page }) => {
    const loginPage = new ClientLoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPageClient(page);
    const checkoutPage = new CheckoutPageClient(page);
    const ordersPage = new OrdersPage(page);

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

    // Proceed to checkout
    await cartPage.clickCheckout();
    await checkoutPage.waitForCheckoutToLoad();

    // Place order
    await checkoutPage.enterCountry(testData.checkout.country);
    await checkoutPage.selectCountryFromDropdown(testData.checkout.country);
    await checkoutPage.clickPlaceOrder();

    // Verify order confirmation
    const confirmationVisible = await checkoutPage.verifyOrderConfirmation();
    expect(confirmationVisible).toBeTruthy();

    // Get Order ID
    const orderId = await checkoutPage.getOrderId();
    expect(orderId).toBeTruthy();

    // Step 1: Navigate to Orders page
    await ordersPage.navigateTo();

    // Wait for orders to load
    await ordersPage.waitForOrdersToLoad();

    // Step 2: Search for the recently placed order
    await ordersPage.searchOrderById(orderId);

    // Expected Result: Order should be listed in order history
    const orderExists = await ordersPage.verifyOrderExists(orderId);
    expect(orderExists).toBeTruthy();

    // Get order details to verify
    const orderDetails = await ordersPage.getOrderDetails(orderId);
    expect(orderDetails).toBeTruthy();
    expect(orderDetails).toContain(orderId);
});

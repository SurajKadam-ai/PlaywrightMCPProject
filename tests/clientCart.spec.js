import { test, expect } from '@playwright/test';
import { ClientLoginPage } from '../pageobjects/ClientLoginPage';
import { ProductsPage } from '../pageobjects/ProductsPage';
import { CartPageClient } from '../pageobjects/CartPageClient';
import { testData } from '../testdata/testdata';

// TC_CART_001 – Add Product to Cart
test('TC_CART_001: Add Product to Cart', async ({ page }) => {
    const loginPage = new ClientLoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPageClient(page);

    // Precondition: User is logged in
    await loginPage.navigateTo();
    await loginPage.login(testData.login.validEmail, testData.login.validPassword);

    // Verify logged in successfully
    const loginSuccessful = await loginPage.verifyLoginSuccess();
    expect(loginSuccessful).toBeTruthy();

    // Wait for products to load
    await productsPage.waitForProductsToLoad();

    // Step 1: Search for product ZARA COAT 3
    const productVisible = await productsPage.isProductVisible(testData.products.productName);
    expect(productVisible).toBeTruthy();

    // Step 2: Click Add to Cart button for the product
    await productsPage.addProductToCart(testData.products.productName);

    // Step 3: Click on Cart icon
    await productsPage.clickCartIcon();

    // Wait for cart page to load
    await cartPage.waitForCartToLoad();

    // Expected Result: Product ZARA COAT 3 should be visible in the cart
    const productInCart = await cartPage.isProductInCart(testData.products.productName);
    expect(productInCart).toBeTruthy();
});

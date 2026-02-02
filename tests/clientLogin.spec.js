import { test, expect } from '@playwright/test';
import { ClientLoginPage } from '../pageobjects/ClientLoginPage';
import { testData } from '../testdata/testdata';

// TC_LOGIN_001 – Valid Login
test('TC_LOGIN_001: User Login with Valid Credentials', async ({ page }) => {
    const loginPage = new ClientLoginPage(page);

    // Step 1: Launch the application URL
    await loginPage.navigateTo();

    // Verify login page is loaded
    await expect(loginPage.emailInput).toBeVisible();

    // Step 2: Enter email in Email field
    await loginPage.enterEmail(testData.login.validEmail);

    // Step 3: Enter password in Password field
    await loginPage.enterPassword(testData.login.validPassword);

    // Step 4: Click on Login button
    await loginPage.clickLogin();

    // Expected Result: User should login successfully
    const loginSuccessful = await loginPage.verifyLoginSuccess();
    expect(loginSuccessful).toBeTruthy();

    // Expected Result: User should be redirected to Dashboard
    expect(page.url()).toContain('dashboard');

    // Expected Result: Logout button should be visible
    const logoutVisible = await loginPage.isLogoutButtonVisible();
    expect(logoutVisible).toBeTruthy();
});

// TC_LOGIN_002 – Invalid Password Login
test('TC_LOGIN_002: User Login with Invalid Password', async ({ page }) => {
    const loginPage = new ClientLoginPage(page);

    // Step 1: Launch the application URL
    await loginPage.navigateTo();

    // Verify login page is loaded
    await expect(loginPage.emailInput).toBeVisible();

    // Step 2: Enter valid email
    await loginPage.enterEmail(testData.login.validEmail);

    // Step 3: Enter invalid password
    await loginPage.enterPassword(testData.login.invalidPassword);

    // Step 4: Click on Login button
    await loginPage.clickLogin();

    // Expected Result: User should not be logged in
    // Check that we're still on login page
    expect(page.url()).toContain('login');
});

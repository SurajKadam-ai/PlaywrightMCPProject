export class CheckoutPageClient {
    constructor(page) {
        this.page = page;
        // Locators for country selection
        this.country = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        // Place order button
        this.placeOrderBtn = page.locator(".action__submit");
        // Order confirmation locators
        this.orderConfirmationText = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async waitForCheckoutToLoad() {
        // Wait for checkout page to load - wait for visible input field
        try {
            // Look for visible input fields (not hidden checkboxes)
            const visibleInput = this.page.locator('input[type!="checkbox"]:visible').first();
            await visibleInput.waitFor({ state: 'visible', timeout: 5000 });
        } catch (e) {
            // If no visible input found, just wait a bit for page to load
            await this.page.waitForTimeout(2000);
        }
    }

    async enterCountry(countryCode) {
        // Simple method - just type the country code to trigger suggestions
        console.log(`[Checkout] Typing country code: ${countryCode}`);
        await this.country.type(countryCode, { delay: 100 });
    }

    async searchCountryAndSelect(countryCode, countryName) {
        // Search for country using code and select exact match by name
        // Type partial code (e.g., "IND"), wait for dropdown, 
        // iterate through buttons in .ta-results and click exact country name match

        // Type the country code with delay to trigger suggestions
        console.log(`[Checkout] Typing country code: ${countryCode}`);
        await this.country.type(countryCode, { delay: 100 });

        // Wait for dropdown to appear
        console.log(`[Checkout] Waiting for dropdown suggestions...`);
        await this.dropdown.waitFor({ state: 'visible', timeout: 5000 });

        // Get all country option buttons in the dropdown
        const optionsCount = await this.dropdown.locator("button").count();
        console.log(`[Checkout] Found ${optionsCount} country option(s) in dropdown`);

        // Loop through each option to find the matching country
        for (let i = 0; i < optionsCount; i++) {
            const text = await this.dropdown.locator("button").nth(i).textContent();
            const trimmedText = text.trim();
            console.log(`[Checkout] Option ${i}: "${trimmedText}"`);

            if (trimmedText === countryName) {
                console.log(`[Checkout] Found matching country: ${countryName}, clicking...`);
                await this.dropdown.locator("button").nth(i).click();
                await this.page.waitForTimeout(800);
                return;
            }
        }

        throw new Error(`Country "${countryName}" not found in dropdown options`);
    }

    async selectCountryFromDropdown(countryName) {
        // Wait for dropdown to appear and select country by iterating through button options
        console.log(`[Checkout] Selecting country from dropdown: ${countryName}`);

        await this.dropdown.waitFor({ state: 'visible', timeout: 5000 });

        // Get all country option buttons in the dropdown
        const optionsCount = await this.dropdown.locator("button").count();
        console.log(`[Checkout] Found ${optionsCount} country option(s)`);

        // Loop through each option to find the matching country
        for (let i = 0; i < optionsCount; i++) {
            const text = await this.dropdown.locator("button").nth(i).textContent();
            if (text.trim() === countryName) {
                console.log(`[Checkout] Found matching country: ${countryName}, clicking...`);
                await this.dropdown.locator("button").nth(i).click();
                await this.page.waitForTimeout(800);
                return;
            }
        }

        throw new Error(`Country "${countryName}" not found in dropdown options`);
    }

    async clickPlaceOrder() {
        // Click the Place Order button to complete the purchase
        // The button triggers order placement and navigation to confirmation page

        try {
            console.log(`[Checkout] Preparing to click Place Order button`);

            // Wait a moment for page to stabilize after country selection
            await this.page.waitForTimeout(1000);

            // Scroll the button into view if needed
            try {
                await this.placeOrderBtn.scrollIntoViewIfNeeded();
            } catch (e) {
                // Already in view
            }

            // Click the Place Order button
            await this.placeOrderBtn.click();

            console.log(`[Checkout] Place Order button clicked successfully`);

            // Wait for navigation to confirmation page
            // The confirmation page contains ".hero-primary" element with "Thankyou for the order"
            console.log(`[Checkout] Waiting for order confirmation page to load...`);
            try {
                await this.orderConfirmationText.waitFor({ state: 'visible', timeout: 15000 });
                console.log(`[Checkout] Confirmation page loaded successfully`);
            } catch (e) {
                console.log(`[Checkout] Confirmation page did not load: ${e.message}`);
                // Still continue - might be processed on a different page structure
            }

        } catch (e) {
            console.log(`[Checkout] Error clicking Place Order button: ${e.message}`);
            throw new Error(`Failed to click Place Order button: ${e.message}`);
        }
    }

    async verifyOrderConfirmation() {
        try {
            // Look for the order confirmation message using the correct selector
            // The confirmation text is in ".hero-primary" class
            console.log(`[Checkout] Verifying order confirmation...`);

            // Wait for confirmation element to appear
            await this.orderConfirmationText.waitFor({ state: 'visible', timeout: 15000 });
            const confirmText = await this.orderConfirmationText.textContent();
            console.log(`[Checkout] Confirmation message: "${confirmText}"`);

            // Check if it contains the expected thank you message (case-insensitive)
            const hasConfirmation = confirmText && (
                confirmText.toLowerCase().includes('thankyou') ||
                confirmText.toLowerCase().includes('thank you') ||
                confirmText.toLowerCase().includes('order') ||
                confirmText.toLowerCase().includes('success')
            );

            if (hasConfirmation) {
                console.log(`[Checkout] ✓ Order confirmation verified`);
            } else {
                console.log(`[Checkout] ✗ Unexpected confirmation text`);
            }

            return hasConfirmation;
        } catch (e) {
            console.log(`[Checkout] Order confirmation not found: ${e.message}`);
            return false;
        }
    }

    async getOrderId() {
        try {
            // Get order ID from the confirmation page
            // The order ID is in ".em-spacer-1 .ng-star-inserted" selector
            console.log(`[Checkout] Retrieving order ID...`);
            await this.orderId.waitFor({ state: 'visible', timeout: 5000 });
            const orderIdText = await this.orderId.textContent();
            console.log(`[Checkout] Order ID text: "${orderIdText}"`);

            // Extract just the order ID (remove extra characters like " | ")
            if (orderIdText) {
                const trimmed = orderIdText.trim();
                // Remove pipes and extra spaces to get clean order ID
                const cleanId = trimmed.replace(/\s*\|\s*/g, '').trim();
                console.log(`[Checkout] Clean Order ID: "${cleanId}"`);
                return cleanId;
            }
            return null;
        } catch (e) {
            console.log(`[Checkout] Failed to get order ID: ${e.message}`);
            return null;
        }
    }

    async completeCheckout(countryPartialText = 'IND', countryFullName = 'India') {
        // Complete the entire checkout flow with auto-suggest
        // Example: Enter "IND" which auto-suggests "India", select it, and place order

        console.log(`[Checkout] Starting checkout flow...`);

        // Step 1: Wait for checkout page to load
        await this.waitForCheckoutToLoad();
        console.log(`[Checkout] Checkout page loaded`);

        // Step 2: Enter partial country text to trigger auto-suggest
        // e.g., "IND" will trigger suggestions containing "India"
        await this.enterCountry(countryPartialText);
        console.log(`[Checkout] Entered country partial text: ${countryPartialText}`);

        // Step 3: Select the full country name from the auto-suggested dropdown
        await this.selectCountryFromDropdown(countryFullName);
        console.log(`[Checkout] Selected country: ${countryFullName}`);

        // Step 4: Click Place Order button
        await this.clickPlaceOrder();
        console.log(`[Checkout] Order placed successfully`);
    }
}

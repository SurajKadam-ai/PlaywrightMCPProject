export class OrdersPage {
    constructor(page) {
        this.page = page;
    }

    async navigateTo() {
        // Navigate to orders page
        const ordersLink = this.page.getByRole('button', { name: 'ORDERS' });
        await ordersLink.click();
        await this.page.waitForTimeout(2000);
    }

    async waitForOrdersToLoad() {
        // Wait for orders list/table to load
        const ordersElement = this.page.locator('table, [class*="order"]').first();
        await ordersElement.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {
            // If table not immediately visible, just wait for page load
        });
        await this.page.waitForTimeout(1000);
    }

    async searchOrderById(orderId) {
        // Find and use search input if available
        console.log(`[Orders] Searching for order ID: ${orderId}`);

        const searchInput = this.page.locator('input[placeholder*="search" i], input[type="search"], input[placeholder*="Order"]').first();

        try {
            const isVisible = await searchInput.isVisible().catch(() => false);
            if (isVisible) {
                console.log(`[Orders] Search input found, filling with order ID`);
                await searchInput.fill(orderId);
                await searchInput.press('Enter');
                await this.page.waitForTimeout(2000);
            }
        } catch (e) {
            console.log(`[Orders] Could not use search input: ${e.message}`);
        }
    }

    async verifyOrderExists(orderId) {
        try {
            console.log(`[Orders] Verifying order exists: ${orderId}`);

            // Wait a moment for page to settle
            await this.page.waitForTimeout(1000);

            // Get the page content to search for order ID
            const pageContent = await this.page.content();

            // Check if order ID exists anywhere on the page
            if (pageContent.includes(orderId)) {
                console.log(`[Orders] ✓ Order ID found in page content`);
                return true;
            }

            // Fallback: Look for the order ID in a text locator
            try {
                const orderElement = this.page.locator(`text=${orderId}`);
                const count = await orderElement.count();

                if (count > 0) {
                    console.log(`[Orders] ✓ Order ID found in DOM (${count} occurrence(s))`);
                    return true;
                }
            } catch (e) {
                console.log(`[Orders] Text locator check failed: ${e.message}`);
            }

            console.log(`[Orders] ✗ Order ID not found`);
            return false;
        } catch (e) {
            console.log(`[Orders] Error verifying order: ${e.message}`);
            return false;
        }
    }

    async getOrderDetails(orderId) {
        const orderRow = this.page.locator(`text=${orderId}`).first();
        return await orderRow.textContent();
    }

    async clickOrderToViewDetails(orderId) {
        const orderRow = this.page.locator(`text=${orderId}`).first();
        await orderRow.click();
        await this.page.waitForTimeout(2000);
    }
}

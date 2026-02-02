export class CartPageClient {
    constructor(page) {
        this.page = page;
    }

    async waitForCartToLoad() {
        // Wait for cart page to load
        try {
            // Look for cart-related content
            const cartContent = this.page.locator('[class*="cart"], text=/Cart|Product/i').first();
            await cartContent.waitFor({ state: 'visible', timeout: 5000 });
        } catch (e) {
            // If specific element not found, just wait for timeout
            await this.page.waitForTimeout(2000);
        }
    }

    async isProductInCart(productName) {
        try {
            // Try looking for heading first
            const productHeading = this.page.getByRole('heading', { name: productName });
            const headingVisible = await productHeading.isVisible().catch(() => false);
            if (headingVisible) return true;

            // If heading not found, look for product name as text anywhere on page
            const productText = this.page.locator(`text=${productName}`);
            const textVisible = await productText.isVisible().catch(() => false);
            if (textVisible) return true;

            // If text not found, check page content contains product name
            const pageContent = await this.page.content();
            return pageContent.includes(productName);
        } catch {
            return false;
        }
    }

    async getCheckoutButton() {
        return this.page.getByRole('button', { name: /Checkout|Check Out/i }).first();
    }

    async clickCheckout() {
        const checkoutBtn = await this.getCheckoutButton();
        await checkoutBtn.click();
        await this.page.waitForTimeout(2000);
    }

    async removeProductFromCart(productName) {
        const productRow = this.page.locator(`text=${productName}`).first().locator('xpath=ancestor::div[@class="cartWrap"] | ancestor::tr');
        const removeButton = productRow.locator('button:has-text("Remove"), button[class*="remove"]').first();
        await removeButton.click();
        await this.page.waitForTimeout(500);
    }

    async getCartTotal() {
        const totalElement = this.page.locator('[class*="total"], text=/Total|Amount/i').first();
        return await totalElement.textContent();
    }
}

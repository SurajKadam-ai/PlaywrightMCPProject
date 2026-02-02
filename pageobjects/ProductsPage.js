export class ProductsPage {
    constructor(page) {
        this.page = page;
    }

    async waitForProductsToLoad() {
        // Wait for products container to be visible - look for product headings
        const productHeading = this.page.getByRole('heading', { name: 'ZARA COAT 3' });
        await productHeading.waitFor({ state: 'visible', timeout: 15000 });
    }

    async searchProduct(productName) {
        // Find the product by name
        const productLocator = this.page.locator(`text=${productName}`).first();
        await productLocator.waitFor({ state: 'visible', timeout: 10000 });
        return productLocator;
    }

    async getProductCard(productName) {
        // Get the product heading
        const productHeading = this.page.getByRole('heading', { name: productName }).first();
        // Navigate to parent card element (2 levels up to get the container with button)
        return productHeading.locator('xpath=ancestor::div[2]');
    }

    async addProductToCart(productName) {
        // Find the Add To Cart button near the product heading
        const heading = this.page.getByRole('heading', { name: productName }).first();
        const addButton = heading.locator('xpath=ancestor::div[2]//button[contains(text(), "Add")]').first();

        await addButton.waitFor({ state: 'visible', timeout: 10000 });
        await addButton.click({ force: true });

        // Wait for action to complete
        await this.page.waitForTimeout(1000);
    }

    async isProductVisible(productName) {
        try {
            const product = this.page.getByRole('heading', { name: productName });
            await product.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async getCartIcon() {
        // Use more specific selector for the Cart navigation button (not Add To Cart)
        return this.page.locator('button[routerlink*="cart"]');
    }

    async clickCartIcon() {
        const cartIcon = await this.getCartIcon();
        await cartIcon.click();
        await this.page.waitForTimeout(2000);
    }
}

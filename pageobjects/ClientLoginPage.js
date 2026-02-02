export class ClientLoginPage {
    constructor(page) {
        this.page = page;
        // Email input field
        this.emailInput = page.getByRole('textbox', { name: 'email@example.com' });
        // Password input field
        this.passwordInput = page.getByRole('textbox', { name: 'enter your passsword' });
        // Login button
        this.loginButton = page.getByRole('button', { name: 'Login' });
        // Sign Out button (visible after login)
        this.logoutButton = page.getByRole('button', { name: 'Sign Out' });
    }

    async navigateTo() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
        await this.page.waitForTimeout(1000);
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
        // Wait a bit for navigation
        await this.page.waitForTimeout(2000);
    }

    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async isLogoutButtonVisible() {
        try {
            await this.logoutButton.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async verifyLoginSuccess() {
        // Check if dashboard URL is present
        const urlCheck = this.page.url().includes('dashboard');
        const logoutVisible = await this.isLogoutButtonVisible();
        return urlCheck || logoutVisible;
    }
}

import { Page, Locator } from '@playwright/test';
import { HelperBase } from './HelperBase';
export class LoginPage extends HelperBase {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByRole("textbox", { name: "Password" });
    this.signInButton = page.getByRole('button', { name: 'Sign in' });
  }
  async goto() {
    await this.page.goto('/login');
  }
  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

}
// Remember: locators go in the constructor, actions go in methods, and assertions stay in the test
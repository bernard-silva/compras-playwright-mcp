import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async entrar(usuario = 'standard_user', senha = 'secret_sauce') {
    await this.page.goto('/');
    await this.page.locator('[data-test="username"]').fill(usuario);
    await this.page.locator('[data-test="password"]').fill(senha);
    await this.page.locator('[data-test="login-button"]').click();
  }
}

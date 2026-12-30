import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly erro: Locator;
  readonly mensagemFinal: Locator;
  readonly total: Locator;

  constructor(private readonly page: Page) {
    this.erro = page.locator('[data-test="error"]');
    this.mensagemFinal = page.locator('[data-test="complete-header"]');
    this.total = page.locator('[data-test="total-label"]');
  }

  async iniciar() {
    await this.page.locator('[data-test="checkout"]').click();
  }

  async preencherDados(nome: string, sobrenome: string, cep: string) {
    await this.page.locator('[data-test="firstName"]').fill(nome);
    await this.page.locator('[data-test="lastName"]').fill(sobrenome);
    await this.page.locator('[data-test="postalCode"]').fill(cep);
    await this.page.locator('[data-test="continue"]').click();
  }

  async finalizar() {
    await this.page.locator('[data-test="finish"]').click();
  }
}

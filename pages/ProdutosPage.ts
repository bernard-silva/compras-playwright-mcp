import { Page, Locator } from '@playwright/test';

export class ProdutosPage {
  readonly nomes: Locator;
  readonly precos: Locator;

  constructor(private readonly page: Page) {
    this.nomes = page.locator('[data-test="inventory-item-name"]');
    this.precos = page.locator('[data-test="inventory-item-price"]');
  }

  async ordenarPor(opcao: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.page.locator('[data-test="product-sort-container"]').selectOption(opcao);
  }

  async adicionar(produto: string) {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: produto })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async abrirCarrinho() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  async valoresDosPrecos(): Promise<number[]> {
    const textos = await this.precos.allTextContents();
    return textos.map((t) => Number(t.replace('$', '')));
  }
}

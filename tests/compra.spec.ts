import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProdutosPage } from '../pages/ProdutosPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Fluxo de compra', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).entrar();
    await expect(page).toHaveURL(/inventory/);
  });

  test('finaliza uma compra com dois produtos', async ({ page }) => {
    const produtos = new ProdutosPage(page);
    const checkout = new CheckoutPage(page);

    await produtos.adicionar('Sauce Labs Backpack');
    await produtos.adicionar('Sauce Labs Bike Light');
    await produtos.abrirCarrinho();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(2);

    await checkout.iniciar();
    await checkout.preencherDados('Maria', 'Silva', '01001-000');
    await expect(checkout.total).toHaveText('Total: $43.18');

    await checkout.finalizar();
    await expect(checkout.mensagemFinal).toHaveText('Thank you for your order!');
  });

  test('exige o nome no checkout', async ({ page }) => {
    const produtos = new ProdutosPage(page);
    const checkout = new CheckoutPage(page);

    await produtos.adicionar('Sauce Labs Onesie');
    await produtos.abrirCarrinho();
    await checkout.iniciar();
    await checkout.preencherDados('', 'Silva', '01001-000');

    await expect(checkout.erro).toHaveText('Error: First Name is required');
  });

  test('remove produto do carrinho', async ({ page }) => {
    const produtos = new ProdutosPage(page);

    await produtos.adicionar('Sauce Labs Fleece Jacket');
    await produtos.abrirCarrinho();
    await page.getByRole('button', { name: 'Remove' }).click();

    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toBeHidden();
  });
});

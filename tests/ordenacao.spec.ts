import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProdutosPage } from '../pages/ProdutosPage';

test.describe('Ordenação de produtos', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).entrar();
  });

  test('ordena por preço do menor para o maior', async ({ page }) => {
    const produtos = new ProdutosPage(page);
    await produtos.ordenarPor('lohi');

    const precos = await produtos.valoresDosPrecos();
    expect(precos).toEqual([...precos].sort((a, b) => a - b));
  });

  test('ordena por nome de Z a A', async ({ page }) => {
    const produtos = new ProdutosPage(page);
    await produtos.ordenarPor('za');

    const nomes = await produtos.nomes.allTextContents();
    expect(nomes).toEqual([...nomes].sort().reverse());
  });
});

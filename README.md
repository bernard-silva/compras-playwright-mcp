# Playwright MCP

Projeto de estudo que usa o **Playwright MCP** (Model Context Protocol) dentro do editor para explorar um site, descobrir os seletores e gerar testes E2E em Playwright com TypeScript.

O MCP liga o editor ao navegador: os passos são descritos em texto no chat do editor, o navegador executa e o resultado vira código de teste, que depois é revisado e executado normalmente.

![Relatório de execução](docs/relatorio.png)

## O que o projeto cobre

- Configuração do servidor Playwright MCP para Cursor (`.cursor/mcp.json`) e VS Code (`.vscode/mcp.json`)
- Roteiros usados para explorar o site e gerar os testes (`roteiros/`)
- Testes E2E do fluxo de compra e da ordenação de produtos
- Page Object Model

## Estrutura

```
.cursor/ e .vscode/   Configuração do servidor MCP
roteiros/             Pedidos usados no chat do editor
pages/                Page Objects (Login, Produtos e Checkout)
tests/                Specs gerados e revisados
docs/                 Imagem do relatório de execução
playwright.config.ts  Configuração dos testes (site, navegador e relatório)
```

## Tecnologias

- Node.js 20+
- Google Chrome instalado
- Playwright Test
- Playwright MCP (`@playwright/mcp`)
- TypeScript
- Cursor ou VS Code

## Como instalar e executar

```bash
npm install
npm test
```

Os testes usam o Google Chrome já instalado na máquina, então não é preciso baixar um navegador com `npx playwright install`.

Outros comandos:

```bash
npm run test:headed   # executa com o navegador visível
npm run report        # abre o relatório HTML
npm run mcp           # inicia o servidor MCP manualmente (o editor já faz isso sozinho)
```

### Usar outro navegador (opcional)

A variável `PW_CHANNEL` troca o navegador. Exemplo com o Chromium do Playwright, que precisa ser baixado antes com `npx playwright install chromium`:

```powershell
# PowerShell (vale até fechar o terminal ou rodar: Remove-Item Env:PW_CHANNEL)
$env:PW_CHANNEL="chromium"; npm test
```

```bash
# Git Bash, Linux ou macOS
PW_CHANNEL=chromium npm test
```

Para usar o Microsoft Edge instalado, troque `chromium` por `msedge`.

## Como ativar o MCP no editor

1. Abra a pasta do projeto no Cursor ou no VS Code.
2. A configuração já está em `.cursor/mcp.json` e `.vscode/mcp.json`.
3. Ative o servidor `playwright` nas configurações de MCP do editor.
4. No chat do editor, use um dos pedidos da pasta `roteiros/`.

## Site usado nos testes

- https://www.saucedemo.com

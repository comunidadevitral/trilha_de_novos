# ADR 0001 — Usar HTML/CSS puro, sem build

## Status

Aceito

## Contexto

O site Trilha de Novos é um site estático de 9 páginas de passo, landing page, mapa e material de apoio. O conteúdo é gerado a partir de `dados/passos.json` por um script Node.js (`scripts/gerar-passos.js`), mas o produto final entregue ao navegador é HTML + CSS estático, servido via GitHub Pages.

Houve a opção de adotar um framework (React, Vue, etc.) ou um gerador de site estático (Eleventy, Hugo, etc.), mas a equipe optou por manter HTML semântico + CSS puro.

## Decisão

- **HTML semântico** puro, sem frameworks de UI.
- **CSS puro** com design tokens via CSS custom properties (`css/tokens.css`).
- **Zero dependências** — nenhum `package.json`, nenhum npm install, nenhum build step.
- **Gerador Node.js** (`scripts/gerar-passos.js`) apenas para produzir os HTMLs a partir do JSON; o gerador não é parte do runtime do site.
- **Hospedagem** via GitHub Pages.
- **Cache-busting** via query string `?v=<versão>` nos links de CSS, já que GitHub Pages não permite cabeçalhos `Cache-Control` personalizados.

## Consequências

### Positivas

- Site 100% offline após carregamento; funciona sem JavaScript para leitura.
- Zero custo de manutenção de dependências, vulnerabilidades de npm, ou quebra por atualização de framework.
- Deploy simples: push de arquivos estáticos para o GitHub Pages.
- Baixa complexidade para colaboradores que conhecem HTML/CSS.

### Negativas

- Não há componente reutilizável automatizado além do que o gerador produz; mudanças globais exigem editar CSS ou regenerar páginas.
- Interatividade limitada (ex.: o botão de apostila consome a GitHub API via JS inline, mas não há SPA).
- Todo conteúdo novo de passo exige editar `dados/passos.json` e rodar `node scripts/gerar-passos.js`.

## Decisões relacionadas

- Nenhuma ainda. Este é o ADR inicial do repositório.

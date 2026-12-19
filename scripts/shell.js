/**
 * Módulo de shell da página.
 *
 * Interface: montarShell(conteudo: string, passo: object): string
 *
 * Montam o HTML completo da página (head, header, breadcrumb, main com
 * conteúdo injetado, footer e script de apostilas). Esconde a estrutura
 * fixa do layout; o caller só precisa fornecer o conteúdo interno e os
 * dados do passo.
 *
 * Não toca no disco — função pura, fácil de testar isoladamente.
 */

function montarShell(conteudo, passo) {
  return `<!DOCTYPE html>
<html lang="pt-BR" data-etapa="1">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${passo.titulo} · Trilha de Novos</title>
  <meta name="description" content="${passo.resumo}" />
  <meta property="og:title" content="${passo.titulo} · Trilha de Novos" />
  <meta property="og:description" content="${passo.resumo}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://ismaelmmachado.github.io/trilha_de_novos/passo-${passo.id}.html" />
  <meta property="og:image" content="https://ismaelmmachado.github.io/trilha_de_novos/og-image.svg" />
  <meta name="twitter:card" content="summary" />
  <link rel="icon" href="favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" media="print" onload="this.media='all'" />
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" /></noscript>
  <link rel="stylesheet" href="css/tokens.css?v=2.29.0" />
  <link rel="stylesheet" href="css/estilo.css?v=2.29.0" />
  <link rel="stylesheet" href="css/print.css?v=2.29.0" media="print" />
</head>
<body>
  <a class="skip-link" href="#main">Ir para o conteúdo</a>

  ${renderHeader()}

  ${renderBreadcrumb(passo.titulo)}

  <main id="main">
    ${conteudo}
  </main>

  ${renderFooter()}

  <script src="scripts/apostilas.js"></script>
</body>
</html>`;
}

/**
 * Renderiza o cabeçalho do site (desktop + mobile).
 * Interface: renderHeader(): string
 */
function renderHeader() {
  return `
<header class="site-header" role="banner">
  <div class="container header-inner">
    <a href="index.html" class="logo" aria-label="Trilha de Novos — Voltar ao início">
      Trilha de Novos
      <span>Comunidade Vitral</span>
    </a>
    <nav class="nav" role="navigation" aria-label="Navegação principal">
      <a href="index.html">Início</a>
      <a href="mapa.html">Mapa</a>
      <a href="material-de-apoio.html">Material de Apoio</a>
    </nav>
  </div>
</header>

<header class="mobile-header" role="banner">
  <nav class="mobile-nav" role="navigation" aria-label="Navegação principal">
    <a href="index.html">Início</a>
    <a href="mapa.html">Mapa</a>
    <a href="material-de-apoio.html">Material de Apoio</a>
  </nav>
</header>`;
}

/**
 * Renderiza o breadcrumb da página.
 * Interface: renderBreadcrumb(nome: string): string
 */
function renderBreadcrumb(nome) {
  return `
<div class="container">
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <a href="index.html">Início</a>
    <span class="breadcrumb-sep">/</span>
    <span>${nome}</span>
  </nav>
</div>`;
}

/**
 * Renderiza o rodapé do site.
 * Interface: renderFooter(): string
 */
function renderFooter() {
  return `
<footer class="site-footer" role="contentinfo">
  <div class="container footer-inner">
    <strong>Trilha de Novos</strong>
    <p>Comunidade Vitral · IPIB São José do Rio Preto</p>
  </div>
</footer>`;
}

module.exports = { montarShell, renderHeader, renderBreadcrumb, renderFooter };

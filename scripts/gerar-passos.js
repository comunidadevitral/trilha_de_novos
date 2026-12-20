const fs = require('fs');
const path = require('path');
const { format } = require('./format');
const { montarShell } = require('./shell');

const passos = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'dados', 'passos.json'), 'utf-8'));

function renderPageHeader(passo) {
  return `
<div class="content-container">
  <div class="page-header">
    <div class="step-meta">
      <span class="etapa-badge">Etapa 1 · Passo ${passo.id}</span>
    </div>
    <h1>${passo.titulo}</h1>
    <p class="step-subtitle">${passo.subtitulo}</p>
  </div>
</div>`;
}

function deveRenderizar(passo, secao) {
  return !(passo.ocultar_secoes || []).includes(secao);
}

function sectionIcon(id) {
  const icons = {
    1: '📖',
    2: '🛠️',
    3: '🎧',
    4: '📚',
    5: '🎯',
    6: '📋'
  };
  return icons[id] || '📄';
}

function renderSectionHeader(icon, titulo) {
  return `
<div class="step-section-header">
  <div class="section-icon">${icon}</div>
  <h2>${titulo}</h2>
</div>`;
}

function renderParaComecar(passo) {
  return `
<div class="step-section">
  ${renderSectionHeader('📖', 'Para Começar')}
  <div class="step-section-content">
    <p>${format(passo.para_comecar.texto)}</p>
    <p><strong>Pergunta para o diálogo:</strong> ${format(passo.para_comecar.pergunta)}</p>
    <div class="para-comecar-footer">
      <a href="#" class="download-btn apostila-btn" data-apostila-token="${passo.pdf}" aria-busy="true" aria-label="Baixar apostila do Passo ${passo.id}">
        <span class="download-icon" aria-hidden="true">↓</span>
        <span class="download-label">Carregando apostila…</span>
      </a>
    </div>
  </div>
</div>`;
}

function renderFerramentas(passo) {
  const ferramentas = passo.ferramentas || [];
  if (ferramentas.length === 0) {
    return `
<div class="step-section">
  ${renderSectionHeader('🛠️', 'Ferramentas')}
  <div class="step-section-content">
    <div class="ouca-placeholder"><p>Em breve</p></div>
  </div>
</div>`;
  }
  const itens = ferramentas.map(f => `
      <div class="ferramenta-item">
        <div class="ferramenta-item-content">
          <span class="ferramenta-icon">${f.icon || '🛠️'}</span>
          <div class="ferramenta-info">
            <strong>${f.nome}</strong>
            <span>${format(f.descricao) || ''}</span>
          </div>
        </div>
        <a class="ferramenta-link" href="${f.link}" target="_blank" rel="noopener noreferrer">${f.rotulo || 'Abrir'}</a>
      </div>`).join('\n');

  return `
<div class="step-section">
  ${renderSectionHeader('🛠️', 'Ferramentas')}
  <div class="step-section-content">
    <p class="ferramentas-intro">Ferramentas que podem apoiar sua caminhada:</p>
    <div class="ferramentas-list">
${itens}
    </div>
  </div>
</div>`;
}

function renderOuca(passo) {
  const ouca = passo.ouca || {};
  if (ouca.tipo !== 'player' || !ouca.src) {
    return `
<div class="step-section">
  ${renderSectionHeader('🎧', 'Ouça')}
  <div class="step-section-content">
    <div class="ouca-placeholder"><p>Em breve</p></div>
  </div>
</div>`;
  }
  return `
<div class="step-section">
  ${renderSectionHeader('🎧', 'Ouça')}
  <div class="step-section-content">
    <div class="aprofunde-list">
      <div class="aprofunde-item">
        <div class="aprofunde-item-content">
          <span class="aprofunde-item-icon">🎧</span>
          <div class="aprofunde-item-info">
            <strong>${ouca.titulo || 'Ouça agora'}</strong>
            <span>${format(ouca.descricao) || ''}</span>
          </div>
        </div>
        <a class="aprofunde-link" href="${ouca.src}" target="_blank" rel="noopener noreferrer">Ouvir</a>
      </div>
    </div>
  </div>
</div>`;
}

const APROFUNDE_TIPOS = {
  livro: { icon: '📖', rotulo: 'Abrir' },
  plano: { icon: '📖', rotulo: 'Abrir' },
  video: { icon: '🎬', rotulo: 'Assistir' },
  musica: { icon: '🎵', rotulo: 'Ouvir' },
  pdf: { icon: '📄', rotulo: 'Baixar' }
};

function renderAprofunde(passo) {
  const itensDados = passo.aprofunde || [];
  if (!Array.isArray(itensDados) || itensDados.length === 0) {
    return `
<div class="step-section">
  ${renderSectionHeader('📚', 'Aprofunde')}
  <div class="step-section-content">
    <div class="ouca-placeholder"><p>Em breve</p></div>
  </div>
</div>`;
  }
  const itens = itensDados.map((item) => {
    const tipo = APROFUNDE_TIPOS[item.tipo] || { icon: '🔗', rotulo: 'Abrir' };
    const icon = item.icon || tipo.icon;
    const rotulo = item.rotulo || tipo.rotulo;
    const link = item.link
      ? `<a class="aprofunde-link" href="${item.link}" target="_blank" rel="noopener noreferrer">${rotulo}</a>`
      : `<span class="aprofunde-link is-empty">Em breve</span>`;
    return `
      <div class="aprofunde-item">
        <div class="aprofunde-item-content">
          <span class="aprofunde-item-icon">${icon}</span>
          <div class="aprofunde-item-info">
            <strong>${item.titulo}</strong>
            <span>${format(item.descricao) || ''}</span>
          </div>
        </div>
        ${link}
      </div>`;
  }).join('');
  return `
<div class="step-section">
  ${renderSectionHeader('📚', 'Aprofunde')}
  <div class="step-section-content">
    <div class="aprofunde-list">
${itens}
    </div>
  </div>
</div>`;
}

function renderPratique(passo) {
  return `
<div class="step-section">
  ${renderSectionHeader('🎯', 'Pratique')}
  <div class="step-section-content">
    <div class="pratique-experimento">
      <strong class="pratique-label">Praticar</strong>
      <p>${format(passo.pratique.experimento)}</p>
    </div>
    <div class="pratique-pergunta">
      <strong>Pergunta da semana</strong>
      <p>${format(passo.pratique.pergunta)}</p>
    </div>
  </div>
</div>`;
}

function renderOrganizese(passo) {
  const diasCompletos = { Seg: 'Segunda-feira', Ter: 'Terça-feira', Qua: 'Quarta-feira', Qui: 'Quinta-feira', Sex: 'Sexta-feira', Sáb: 'Sábado', Dom: 'Domingo' };
  let html = `
<div class="step-section">
  ${renderSectionHeader('📋', 'Organize-se')}
  <div class="step-section-content">
    <p>${format(passo.organizese.introducao)}</p>
    <div class="week-plan-grid">`;

  for (const dia of passo.organizese.dias) {
    const nomeCompleto = diasCompletos[dia.dia] || dia.dia;
    html += `
      <div class="week-day-card">
        <strong>${nomeCompleto}</strong>`;
    if (dia.texto) {
      html += `\n        <span>${format(dia.texto)}</span>`;
    } else {
      html += `\n        <span class="day-empty">Em breve</span>`;
    }
    html += `
      </div>`;
  }

  html += `
    </div>
  </div>
</div>`;
  return html;
}

function renderStepNav(passoId) {
  const prev = passoId > 1 ? `<a href="passo-${passoId - 1}.html" class="step-nav-link">← ${passoId - 1}. Anterior</a>` : `<span class="step-nav-link disabled">← Anterior</span>`;
  const next = passoId < 9 ? `<a href="passo-${passoId + 1}.html" class="step-nav-link">${passoId + 1}. Próximo →</a>` : `<span class="step-nav-link disabled">Próximo →</span>`;

  return `
<div class="step-nav">
  ${prev}
  <a href="index.html" class="step-nav-link">Início</a>
  ${next}
</div>`;
}

/**
 * Monta o conteúdo interno da página de passo.
 *
 * Interface: montarPagina(passo: object): string
 *
 * Recebe os dados do passo e retorna apenas o HTML interno do <main>.
 * O shell (head, header, footer, etc.) é montado por montarShell().
 */
function montarPagina(passo) {
  return `
    ${renderPageHeader(passo)}

    <div class="content-container" id="passo-container">
      ${renderParaComecar(passo)}

      ${deveRenderizar(passo, 'ferramentas') ? renderFerramentas(passo) : ''}

      ${deveRenderizar(passo, 'ouca') ? renderOuca(passo) : ''}

      ${renderAprofunde(passo)}

      ${renderPratique(passo)}

      ${renderOrganizese(passo)}

      ${renderStepNav(passo.id)}
    </div>`;
}

/**
 * Escreve uma página HTML no disco.
 *
 * Interface: escreverPagina(nomeArquivo: string, html: string): void
 *
 * Separa a responsabilidade de I/O da lógica de renderização.
 */
function escreverPagina(nomeArquivo, html) {
  fs.writeFileSync(path.join(__dirname, '..', nomeArquivo), html, 'utf-8');
  console.log(`✓ Gerado: ${nomeArquivo}`);
}

/**
 * Orquestra a geração de uma página: monta o shell com o conteúdo interno
 * e escreve no disco.
 */
function gerarPagina(passo) {
  const conteudo = montarPagina(passo);
  const html = montarShell(conteudo, passo);
  const nomeArquivo = `passo-${passo.id}.html`;
  escreverPagina(nomeArquivo, html);
}

passos.forEach(gerarPagina);
console.log(`\nConcluído! ${passos.length} páginas geradas em ${path.resolve(__dirname, '..')}`);

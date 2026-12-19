# ATUALIZAÇÃO GERAL — Runbook do Projeto

Este documento é o **ponto de entrada único** para executar uma atualização geral da
Trilha de Novos. Ele não substitui os documentos que referencia — ele **orquestra** o
fluxo de ponta a ponta. Leia-o por completo antes de começar.

---

## 1. Escopo

A atualização geral cobre **tudo**:

- **Conteúdo:** revisão dos 9 passos (`dados/passos.json`)
- **Verificação:** checklist de qualidade (Regra de Ouro, NVT, placeholders, HTML, `?v=`)
- **Versionamento e salvamento:** tag, push `homologacao` e `main`

---

## 2. Inventário de conteúdo

Onde tudo mora:

| O quê | Onde | Como editar |
|---|---|---|
| Conteúdo dos 9 passos | `dados/passos.json` | via `docs/MANUTENCAO.md` (nunca editar HTML na mão) |
| Páginas dos passos | `passo-1.html` … `passo-9.html` | **geradas** — não editar |
| Landing / cards dos passos | `index.html` | carrega via `fetch('dados/passos.json')` — não editar à mão |
| Mapa do facilitador | `mapa.html` | estático — editar direto |
| Material de Apoio | `material-de-apoio.html` | estático — editar direto |
| Apostilas | `docs/apostilas/docx/` (fonte da verdade) e `docs/apostilas/pdf/` (baixadas pelo site) | substituir arquivo em `main` → sincronizar `homologacao` (ver seção 3, Etapa 2A) |
| Estilos | `css/tokens.css`, `estilo.css`, `mapa.css`, `material-de-apoio.css`, `print.css` | editar direto + subir `?v=` |
| Gerador | `scripts/gerar-passos.js` | editar direto (gera as passos) |

---

## 3. Workflow de atualização geral

### Etapa 1 — Contexto

Leia antes de mexer em qualquer arquivo:

1. `CLAUDE.md` — **Regra de Ouro** (padrão de conteúdo) e **Regra de Salvamento** (git).
2. `docs/MANUTENCAO.md` — contrato de manutenção de conteúdo (formatos e ações).

### Etapa 2 — Conteúdo (9 passos)

1. Revise cada um dos 9 passos em `dados/passos.json`.
2. Aplique as mudanças conforme `docs/MANUTENCAO.md`:
   - Formato 1 (arquivo Markdown completo) ou Formato 2 (instrução em linha)
   - Ações: `INCLUIR`, `SUBSTITUIR`, `REMOVER`
3. Confira as citações bíblicas: **todas na NVT** (Nova Versão Transformadora).
4. Lembre do placeholder "Em breve": seções vazias (Aprofunde, dias de
   Organize-se) exibem placeholder — não deixe conteúdo órfão.
5. Lembre do controle de exibição `ocultar_secoes` (ver `docs/MANUTENCAO.md`,
   seção 2): hoje Ferramentas e Ouça estão ocultas em todos os passos — dados
   permanecem no JSON (reversível), mas não são renderizados.

### Etapa 2A — Apostilas (docx/pdf)

1. Suba os novos arquivos em **`main`**:
   - `.docx` → `docs/apostilas/docx/` (fonte da verdade)
   - `.pdf` → `docs/apostilas/pdf/` (baixadas pelo site)
2. Sincronize a cópia local/VPS com `main` e atualize a branch `homologacao` para
   ficar **igual a `main`** em `docs/apostilas`.
3. Valide os tokens de busca do campo `pdf` em `dados/passos.json` (ver
   `docs/MANUTENCAO.md`, seção 7): todo PDF baixável precisa ter o nome contendo o
   token do passo (ex.: `PASSO 8`). Se faltar, o botão mostra "Apostila em breve".

### Etapa 3 — Código

Revise o gerador `scripts/gerar-passos.js` e os arquivos CSS se houver correções pendentes de estilo ou lógica de geração.

### Etapa 4 — Regenerar

```bash
node scripts/gerar-passos.js
```

Confirme que as 9 páginas foram geradas sem erro.

### Etapa 5 — Verificar

Passe o checklist da seção 4 abaixo. Corrija o que falhar e regenere novamente.

### Etapa 6 — Versionar e salvar

1. Suba o `?v=` se houver mudança de CSS.
2. Salve seguindo a **Regra de Salvamento** do `CLAUDE.md`:
   - commit + tag na branch `homologacao`
   - push `homologacao --tags`
   - sincronize `main` (fast-forward) quando for para produção

---

## 4. Checklist de verificação

Antes de finalizar qualquer atualização geral:

| Critério | Verificação |
|---|---|
| Regra de Ouro | Simples, missional, acolhedor; sem jargões; coerente com o Playbook |
| NVT | Todas as citações bíblicas na Nova Versão Transformadora |
| Placeholders | Seções vazias mostram "Em breve", não quebram o layout; seções em `ocultar_secoes` não aparecem |
| HTML | `passo-N.html` válido, sem conteúdo perdido nas 9 páginas |
| Landing | `index.html` carrega os passos via JSON (cards corretos) |
| Cache-busting | `?v=` subiu se houve mudança de CSS (todas as páginas + gerador) |
| Apostilas | PDFs baixáveis de todos os passos em `docs/apostilas/pdf/`, nomes contêm o token; `docs/apostilas` de `homologacao` igual a `main` |
| Versionamento | Tag criada; `homologacao` e `main` sincronizados |

---

## 5. Referências

| Documento | Papel |
|---|---|
| `CLAUDE.md` | Regra de Ouro + Regra de Salvamento |
| `docs/MANUTENCAO.md` | Contrato de manutenção de conteúdo |
| `README.md` | Visão geral e estrutura do projeto |

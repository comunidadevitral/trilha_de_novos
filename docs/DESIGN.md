# Design System — Trilha de Novos

## Visão geral

O design system deste projeto é simples: **CSS puro** com **design tokens** definidos em `css/tokens.css`. Nada de frameworks, sem build — só HTML, CSS e JS puro.

As páginas usam os tokens por meio de `var(--nome-do-token)`. Por exemplo:

```css
.botao {
  background: var(--accent);
  font-weight: var(--fw-semibold);
  box-shadow: var(--shadow-md);
}
```

## Tokens de fonte

| Token | Valor | Uso |
|---|---|---|
| `--fw-normal` | 400 | Textos comuns |
| `--fw-medium` | 500 | Itens secundários, links |
| `--fw-semibold` | 600 | Títulos de seção |
| `--fw-bold` | 700 | Títulos principais, nav ativa |

## Tokens de cor

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#FAFAF8` | Fundo da página |
| `--color-surface` | `#FFFFFF` | Cartões, blocos |
| `--color-text` | `#1C1917` | Texto principal |
| `--color-muted` | `#78716C` | Texto secundário |
| `--color-border` | `rgba(28, 25, 23, 0.08)` | Bordas sutis |

## Tokens de espaço

| Token | Valor | Uso |
|---|---|---|
| `--space-xs` | 4px | Pequenos espaçamentos |
| `--space-sm` | 8px | Padrão |
| `--space-md` | 16px | Entrada de seção |
| `--space-lg` | 24px | Botões, CTA |
| `--space-xl` | 32px | Margens grandes |
| `--space-2xl` | 48px | (mesmo valor do mínimo de altura dos botões) |
| `--space-3xl` | 64px | (maior espaço) |

## Tokens de canto e sombra

| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | 8px | Cantos pequenos |
| `--radius-md` | 12px | Cantos médios |
| `--radius-lg` | 16px | Cantos grandes |
| `--radius-xl` | 24px | Cantos grandes |
| `--radius-full` | 9999px | Botões (pílulas) |
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.04)` | Sombra sutil |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.06)` | Sombra padrão |
| `--shadow-lg` | `0 8px 24px rgba(0,0,0,0.08)` | Sombra forte |
| `--shadow-xl` | `0 16px 40px rgba(0,0,0,0.10)` | Sombra extra |

## Tokens de etapa (amarelo)

A etapa atual é a **1 – Amarelo**. Os tokens `--accent`, `--accent-soft`, `--accent-border`, `--accent-hover`, `--accent-text`, `--accent-on-accent` e `--accent-gradient` são definidos sob `[data-etapa="1"]`.

## Convenções de acessibilidade

- **Mínimo de altura (touch target)**: 48px em botões e links interativos.
- **Backgrounds**: usar `var(--white)` ou tokens de cor, nunca valores `rgba(...)` literais no CSS.
- **Sombras**: usar os tokens `--shadow-sm/md/lg/xl`; evitar sombras arbitrárias.
- **Font‑weight**: usar os tokens `--fw-*` em vez de números.

## Páginas e componentes

Os componentes visuais estão em:

- `css/estilo.css` — layout global, header, footer, botões, cards, etc.
- `css/mapa.css` — estilos específicos da página Mapa.
- `css/material-de-apoio.css` — estilos do Material de Apoio.
- `css/print.css` — estilos de impressão.

Cada HTML referencia as folhas de estilo com `?v=<versão>` para cache‑busting. Ao alterar qualquer CSS, atualize a versão no query string em todos os HTMLs (ou no gerador `scripts/gerar-passos.js`).

## Próximos passos

- Manter o design system baseado em tokens (evitar valores literais no CSS).
- Ao adicionar novos elementos, use os tokens existentes.
- Registrar novos tokens em `css/tokens.css` antes de usá‑los.

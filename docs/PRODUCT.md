# Produto — Trilha de Novos

## O que é

A **Trilha de Novos** é o programa de discipulado da **Comunidade Vitral (IPIB)** — um site estático com 9 encontros (passos) para quem está começando a caminhada cristã.

O objetivo é simples: ajudar cada pessoa a **caminhar com Jesus e com a comunidade** — não apenas "aprender sobre" a fé, mas **viver** a fé no dia a dia, na cidade e com o próximo.

## Público

- Pessoas que estão começando (ou recomeçando) a caminhada cristã.
- Novos membros e visitantes da Comunidade Vitral que querem entender a fé de forma simples e acolhedora.
- Facilitadores que conduzem os encontros (com apoio do **Mapa**).

## Estrutura do produto

| Parte | Arquivo | O que é |
|---|---|---|
| **Landing** | `index.html` | Apresenta a trilha, hero + grid com os 9 passos |
| **Passos** | `passo-1.html` … `passo-9.html` | Os 9 encontros do programa |
| **Mapa** | `mapa.html` | Orientação para facilitadores (10 seções) |
| **Material de Apoio** | `material-de-apoio.html` | 6 seções de recursos (App da Bíblia, Lectio 365, devocionais, podcasts, playlists, OneYouVersion) |
| **Erro 404** | `404.html` | Página personalizada |
| **Apostilas** | `docs/apostilas/` | PDF/Word de cada passo (download pelos botões) |

Cada passo tem seções:

- **Para Começar** — texto bíblico + pergunta de aquecimento.
- **Aprofunde** — materiais complementares (livro, plano, vídeo, música, PDF).
- **Pratique** — experimento da semana + pergunta.
- **Organize-se** — 7 dias de devocional.
- **Ferramentas** / **Ouça** — seções opcionais, controladas por `ocultar_secoes` no JSON.

## Como funciona

- **Conteúdo**: tudo vive em `dados/passos.json` (nunca edite os HTMLs gerados manualmente).
- **Geração**: `node scripts/gerar-passos.js` regera `passo-1.html` … `passo-9.html` a partir do JSON.
- **Apostilas**: o botão "Baixar Apostila" de cada passo resolve o PDF dinamicamente via GitHub API (`scripts/apostilas.js`), casando o token do passo com o nome do arquivo em `docs/apostilas/pdf/`.

## O que não é

- Não é um curso acadêmico de teologia — é um convite à caminhada.
- Não pressiona: decisões são convites, não exigências. "Venha como você está."

## Valores

Simples, missional e acolhedor; Reformado, Protestante e Presbiteriano (IPIB); citações bíblicas sempre na **NVT**; linguagem acessível, sem jargões; foco no discipulado — "Esteja com Jesus, Torne‑se como Ele, Faça como Ele fez".

## Manutenção

Para detalhes operacionais, veja `docs/ATUALIZACAO-GERAL.md` (runbook de ponta a ponta) e `docs/MANUTENCAO.md` (contrato de manutenção de conteúdo dos passos).

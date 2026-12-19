# Glossário — Trilha de Novos (Comunidade Vitral)

Fonte única de verdade para os termos do domínio deste repositório. Consulte antes de introduzir um novo termo.

## Termos do domínio

| Termo | Significado |
|---|---|
| **Trilha de Novos** | Programa de discipulado da Comunidade Vitral (IPIB) com 9 encontros para quem está começando a caminhada cristã. |
| **Passo** | Cada um dos 9 encontros da trilha (Passo 1 a Passo 9). Representado por um objeto em `dados/passos.json` e por uma página gerada `passo-N.html`. |
| **Etapa** | Fase da trilha. O site está na **etapa 1** (amarelo), definida nos design tokens. |
| **Apostila** | Material de apoio de cada passo. Existe em duas versões: `.docx` (fonte da verdade, edição manual) e `.pdf` (baixado pelo site via botão "Baixar Apostila"). |
| **Token de busca** | Campo `pdf` de cada passo em `dados/passos.json`. Usado pelo script `scripts/apostilas.js` para casar o passo com o nome do arquivo PDF na pasta `docs/apostilas/pdf/`. Exemplo: `PASSO 8`, `Quem Somos e Como Caminhamos`. |
| **dados/passos.json** | Fonte única do conteúdo dos 9 passos. Nunca editar `passo-N.html` à mão; editar o JSON e rodar o gerador. |
| **Gerador de passos** | Script `scripts/gerar-passos.js` que lê `dados/passos.json` e gera as páginas `passo-1.html` a `passo-9.html`. Rode com `node scripts/gerar-passos.js`. |
| **Seção de passo** | Bloco de conteúdo de um passo: `para_comecar`, `ferramentas`, `ouca`, `aprofunde`, `pratique`, `organizese`. |
| **ocultar_secoes** | Campo opcional por passo em `dados/passos.json`. Lista de seções que não devem ser renderizadas na página (ex.: `["ferramentas", "ouca"]`). |
| **inlineFormat()** | Função do gerador que converte formatação leve do JSON em HTML: `**negrito**` → `<strong>`, `*itálico*` → `<em>`, `###` → `<strong>`, `\n` → `<br>`. |
| **Script de apostilas** | `scripts/apostilas.js`. Carregado em cada `passo-N.html`, consulta a GitHub API para listar `docs/apostilas/pdf/` e casar o token do passo com o nome do arquivo. |
| **docs/apostilas/docx/** | Pasta das versões `.docx` das apostilas (fonte da verdade, upload manual). Não baixadas pelo site. |
| **docs/apostilas/pdf/** | Pasta das versões `.pdf` das apostilas. É daqui que o site baixa via botão. |
| **Cache-busting (`?v=`)** | Query string anexada aos arquivos CSS (`css/estilo.css?v=2.29.0`) para forçar o navegador a baixar o CSS atualizado. Deve ser bumpado em todas as páginas e no `gerar-passos.js` ao alterar qualquer CSS. |
| **Branch homologacao** | Branch ativa de trabalho do projeto. |
| **Branch main** | Branch de produção. Versão oficial do que está no ar (GitHub Pages). |
| **TAG** | Marcação de versão (ex.: `v1.0.0`, `v2.29.0`). Usada para versionar releases. |
| **NVT** | Nova Versão Transformadora — tradução bíblica padrão usada em todas as citações do projeto. |
| **IPIB** | Igreja Presbiteriana do Brasil — denominação à qual a Comunidade Vitral pertence. |

## Como usar este glossário

1. Antes de criar ou editar código, verifique se o termo já existe aqui.
2. Use exatamente a mesma terminologia em nomes de variáveis, campos do JSON, classes CSS e commits.
3. Se surgir um novo termo de domínio, adicione-o a esta tabela em vez de espalhar nomes diferentes pelo código.
4. Este é um repositório **single-context**: não há `GLOSSARY-MAP.md` nem glossários por contexto.

## ADRs

Decisões de arquitetura ficam em `docs/adr/`, numeradas (ex.: `0001-usar-html-puro.md`), com contexto, decisão e consequências.

# Especificação — Template de Trilha (estrutura reutilizável)

Este documento define a estrutura padrão para criar **novas trilhas** com conteúdos diferentes, mas com a mesma arquitetura, seções e componentes da Trilha de Novos.

É um template de replicação: copie a estrutura, substitua o conteúdo em `dados/conteudo.json`, rode o gerador e publique.

---

## 1. Estrutura de pastas

```
nova-trilha/
├── index.html                # Landing page (gerada a partir do JSON)
├── passo-1.html … passo-N.html # Páginas dos encontros (geradas)
├── mapa.html                 # Orientação para facilitadores (estático)
├── material-de-apoio.html    # Recursos complementares (estático)
├── 404.html                  # Erro personalizado (estático)
├── css/
│   ├── tokens.css            # Design tokens (cores, fontes, espaçamentos)
│   ├── estilo.css            # Componentes globais
│   ├── mapa.css              # Classes específicas do mapa
│   ├── material-de-apoio.css # Classes do material de apoio
│   └── print.css             # Estilos de impressão
├── scripts/
│   ├── gerar-paginas.js      # Lê dados/conteudo.json e gera passo-N.html
│   └── apostilas.js          # Resolve download de apostilas (opcional)
├── dados/
│   └── conteudo.json         # Fonte da verdade — todo o conteúdo das trilhas
├── docs/
│   └── apostilas/
│       ├── docx/             # Versões .docx (fonte da verdade, upload manual)
│       └── pdf/              # Versões .pdf (baixadas pelo site)
├── favicon.svg
├── og-image.svg
└── README.md
```

---

## 2. Formato do `dados/conteudo.json`

Este é o único arquivo que contém todo o conteúdo. Edite-o para criar uma nova trilha. Nunca edite os HTML gerados à mão.

### Estrutura raiz

```json
[
  {
    "id": 1,
    "titulo": "Título do Passo 1",
    "subtitulo": "Subtítulo descritivo do encontro",
    "etapa": 1,
    "ocultar_secoes": ["ferramentas", "ouca"],
    "resumo": "Resumo curto para meta description e cards.",
    "para_comecar": {
      "texto": "Texto introdutório. Pode incluir **negrito**, *itálico* e quebras de linha.\n\n**Texto Bíblico:** \"...\" — Referência, NVT",
      "pergunta": "Pergunta para o diálogo do encontro."
    },
    "ferramentas": [
      {
        "icon": "📖",
        "nome": "Nome da ferramenta",
        "descricao": "Descrição curta.",
        "link": "https://exemplo.com",
        "rotulo": "Acessar"
      }
    ],
    "ouca": {
      "tipo": "placeholder",
      "src": ""
    },
    "aprofunde": [
      {
        "tipo": "livro",
        "titulo": "Título do material",
        "descricao": "Descrição do material complementar.",
        "link": "https://exemplo.com",
        "rotulo": "Abrir"
      }
    ],
    "pratique": {
      "experimento": "Desafio prático para a semana.\n\nCom múltiplos parágrafos.",
      "pergunta": "Pergunta de reflexão."
    },
    "organizese": {
      "introducao": "Sugestões para a semana:",
      "dias": [
        { "dia": "Seg", "texto": "Texto do dia." },
        { "dia": "Ter", "texto": "Texto do dia." },
        { "dia": "Qua", "texto": "" },
        { "dia": "Qui", "texto": "" },
        { "dia": "Sex", "texto": "" },
        { "dia": "Sáb", "texto": "" },
        { "dia": "Dom", "texto": "" }
      ]
    },
    "pdf": "Token de busca da apostila"
  }
]
```

### Campos por seção

| Seção | Campo | Obrigatório | Descrição |
|-------|-------|-------------|-----------|
| Identificação | `id` | Sim | Número sequencial (1 a N) |
| Identificação | `titulo` | Sim | Título da página |
| Identificação | `subtitulo` | Sim | Subtítulo exibido abaixo do título |
| Identificação | `etapa` | Sim | Número da etapa (usada em `--data-etapa`) |
| Controle | `ocultar_secoes` | Não | Array de seções a não renderizar (ex.: `["ferramentas", "ouca"]`) |
| Controle | `resumo` | Sim | Resumo para meta description e og:description |
| Para Começar | `para_comecar.texto` | Sim | Texto principal (suporte `**negrito**`, `*itálico*`, `\n`) |
| Para Começar | `para_comecar.pergunta` | Sim | Pergunta para diálogo |
| Ferramentas | `ferramentas[]` | Não | Array de objetos com icon, nome, descricao, link, rotulo |
| Ouça | `ouca` | Não | `{ tipo: "placeholder" \| "player", src, titulo, descricao }` |
| Aprofunde | `aprofunde[]` | Não | Array de materiais complementares (tipo: livro, plano, video, musica, pdf) |
| Pratique | `pratique.experimento` | Sim | Desafio prático da semana |
| Pratique | `pratique.pergunta` | Sim | Pergunta de reflexão |
| Organize-se | `organizese.introducao` | Sim | Texto introdutório da semana |
| Organize-se | `organizese.dias[]` | Sim | 7 objetos com `dia` (Seg…Dom) e `texto` |
| Apostila | `pdf` | Não | Token para buscar o PDF em `docs/apostilas/pdf/` |

### Regras de formatação leve (suporte no JSON)

| Marcador no JSON | Resultado no HTML |
|------------------|-------------------|
| `**texto**` | `<strong>texto</strong>` |
| `*texto*` | `<em>texto</em>` |
| `### texto` | `<strong>texto</strong>` (no início de linha) |
| `\n` (quebra de linha) | `<br>` |

---

## 3. Scripts

### `scripts/gerar-paginas.js`

Lê `dados/conteudo.json` e gera `passo-1.html` … `passo-N.html`.

Responsabilidades:
- Ler o JSON de entrada
- Para cada passo, montar o HTML completo (head, header, breadcrumb, conteúdo, footer)
- Aplicar `ocultar_secoes` para pular seções não desejadas
- Gerar o HTML com `inlineFormat()` para conversão de markdown leve
- Escrever os arquivos no disco
- Imprimir log de conclusão

Interface mínima esperada:
```javascript
// Entrada: objeto do passo (do JSON)
// Saída: string HTML completa da página
function montarPagina(passo) { ... }

// Entrada: nome do arquivo + string HTML
// Saída: escreve no disco
function escreverPagina(nome, html) { ... }
```

### `scripts/apostilas.js` (opcional)

Carregado em cada `passo-N.html`. Consulta a GitHub API para listar `docs/apostilas/pdf/` e casar o token `pdf` do passo com o nome do arquivo. Se não houver GitHub API, pode ser substituído por links diretos.

---

## 4. CSS e Design Tokens

### `css/tokens.css`

Defina variáveis CSS para cores, fontes, espaçamentos, border-radius e sombras. Exemplo da etapa 1 (amarelo):

```css
:root {
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', sans-serif;
  --color-bg: #FAFAF8;
  --color-surface: #FFFFFF;
  --color-text: #1C1917;
  --accent: #EAB308;
  --space-md: 16px;
  --radius-md: 12px;
}
```

Para uma nova trilha com etapa diferente, sobrescreva apenas as variáveis de cor e etapa:

```css
[data-etapa="2"] {
  --accent: #3B82F6; /* azul, por exemplo */
}
```

### `css/estilo.css`

Componentes globais: header, nav, footer, seções de passo, cards, botões, placeholders "Em breve", skip link.

---

## 5. Páginas estáticas (não geradas)

| Arquivo | Como editar |
|---------|-------------|
| `index.html` | Carrega `dados/conteudo.json` via `fetch` e monta os cards dos passos dinamicamente |
| `mapa.html` | Estático — editar diretamente |
| `material-de-apoio.html` | Estático — editar diretamente |
| `404.html` | Estático — editar diretamente |

---

## 6. Regras de conteúdo (Regra de Ouro)

Toda nova trilha deve seguir:

- **Simples**: frases curtas, estrutura clara, sem excesso de informação
- **Missional**: aponta para fora, para o serviço e o próximo
- **Acolhedor**: linguagem convidativa, "venha como você está"
- **Sem jargões**: nada de tecnicismos não explicados
- **Coloquial**: parece uma conversa, não um manual
- **NVT**: todas as citações bíblicas na Nova Versão Transformadora
- **Foco no discipulado**: formar discípulos, não apenas informar

---

## 7. Como criar uma nova trilha a partir deste template

1. **Copie a estrutura** de pastas para um novo repositório ou pasta.
2. **Edite `dados/conteudo.json`** com o conteúdo da nova trilha (quantos passos quiser).
3. **Ajuste `css/tokens.css`** se quiser uma etapa/cor diferente.
4. **Rode o gerador**: `node scripts/gerar-paginas.js`
5. **Verifique** as páginas geradas no navegador.
6. **Publique** em qualquer servidor estático (GitHub Pages, Netlify, etc.).

---

## 8. Versionamento

- Use branches: `homologacao` (trabalho) e `main` (produção).
- Crie tags para versões (ex: `v1.0.0-nova-trilha`).
- Não use `CHANGELOG.md` a menos que queira histórico formal.

---

## Referências neste repositório

- `CLAUDE.md` — Regras de Ouro + configuração de agent skills
- `GLOSSARY.md` — Termos de domínio (passo, apostila, token, ocultar_secoes, etc.)
- `docs/adr/0001-usar-html-puro.md` — Decisão de arquitetura HTML/CSS puro
- `docs/agents/` — Configuração de issue tracker, triage labels, domain docs
- `openspec/specs/` — Specs ativas de cada página (landing, mapa, passo, etc.)

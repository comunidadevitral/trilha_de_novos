 ### 🎯 Objetivo

Limpar cada pasta e sub-pasta deste projeto, mantendo apenas o essencial para o Impeccable e garantindo que o sistema de design (DESIGN.md, css/tokens.css, docs/PRODUCT.md) seja preservado.

 ────────────────────────────────────────────────────────────────────────────────

 ### 📂 Entrada (preencha conforme o alvo)

 ```text
   Branch a ser atualizado: <main|HOMOLOGAÇÃO>
 ```

 ────────────────────────────────────────────────────────────────────────────────

 ### ✅ Etapas a seguir

 1. Identificar arquivos a remover
     - Arquivos gerados por Matt Pocock (.claude/skills/impeccable, .codex/..., .scratch/**, prototype/, server.log).
     - Arquivos temporários/artefatos (LIMPEZA_RELATORIO.md, AUDIT_SUMMARY.md, MVP_PROPOSAL_SUMMARY.md, RESEARCH_UNIFICACAO_VISUAL.md, ESTRUTURA_JORNADA.md, IMPECCABLE_AUDIT.md, etc.).
     - Documentos de limpeza antigos (.scratch/..., issue-tracker.md, retro-*.md, etc.).

 2. Manter apenas o necessário
     - HTMLs originais: todos os arquivos .html (páginas principais e de estação).
     - CSS/Tokens: css/tokens.css (ou equivalentemente o arquivo de tokens do site).
     - Documentação do produto: PRODUCT.md (se existir) – geralmente em docs/.
     - Configurações: .impeccable/config.json (se presente).
     - Arquivos de configuração locais: AGENTS.md, README.md (se relevante).

 3. Corrigir anti‑patterns & design tokens
     - Remover kicker elements (section-label), side‑tab border issues, background rgba → use var(--white).
     - Substituir font-weight: N (número) por var(--fw-bold/medium/semibold/bold).
     - Substituir box-shadow: [rgba(...)] ou 0 [N] por var(--shadow-sm/md/lg).
     - Substituir text-shadow: rgba(...) por var(--shadow-sm).
     - Garantir min-height: 48px e min-width: 48px nos botões/interativos mobile.

 4. Verificar anti‑patterns com Impeccable
    ```bash
      /home/ismael/.agents/skills/impeccable/scripts/impeccable detect <caminho> --no-advisory
    ```
     - Deve retornar 0 findings (apenas mensagens informativas sobre cores padrão).

 5. Atualizar design.json (se existir)
     - Alinhar font-family para var(--font-sans) e --header-bg com recuo correto.

 6. Commit & Push
    ```bash
      cd <repo-root>
      git add -A
      git commit -m "cleanup: remove unnecessary files, keep only essentials for impeccable"
      git push origin <branch>   # main ou HOMOLOGAÇÃO
    ```

 7. Registrar pendências (opcional)
     - Anotar URLs externas das estações (para que os CTAs apontem para links externos, não páginas internas).
     - Confirmar pastas de download (/downloads/...) e arquivos PDF/MD.

 ────────────────────────────────────────────────────────────────────────────────

 ### 🛠️ Comandos úteis por site

 ```bash
   # Verificar status
   impeccable status

   # Detectar anti-patterns
   impeccable detect . --no-advisory

   # Contexto do design system
   impeccable context

   # Documentar o sistema existente
   /home/ismael/.agents/skills/impeccable/scripts/impeccable document   # (não é CLI; usar chat)

   # Polishing (última etapa)
   /impeccable polish   # (playbook)

   # Atualizar PRODUCT.md se necessário
   impeccable init      # (via chat)
 ```

 ────────────────────────────────────────────────────────────────────────────────

 ### 📝 Resumo da limpeza por site

 ┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┬────────────────────────────────────────────────────┬────────────────────────┐
 │ Artefato                                                                                                                                        │ O que eliminar                                     │ O que manter           │
 ├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────────┼────────────────────────┤
 │ .scratch/                                                                                                                                       │ Todos os arquivos (mapas, tickets, retrospectivas) │ —                      │
 ├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────────┼────────────────────────┤
 │ prototype/                                                                                                                                      │ README.md, index.html                              │ —                      │
 ├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────────┼────────────────────────┤
 │ .claude/skills/impeccable                                                                                                                       │ Skill local                                        │ —                      │
 ├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────────┼────────────────────────┤
 │ .codex/                                                                                                                                         │ Arquivos codex                                     │ —                      │
 ├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────────┼────────────────────────┤
 │ server.log                                                                                                                                      │ Logs operacionais                                  │ —                      │
 ├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────────┼────────────────────────┤
 │ LIMPEZA_RELATORIO.md, AUDIT_SUMMARY.md, MVP_PROPOSAL_SUMMARY.md, RESEARCH_UNIFICACAO_VISUAL.md, ESTRUTURA_JORNADA.md, IMPECCABLE_AUDIT.md, etc. │ Arquivos de limpeza temporários                    │ —                      │
 ├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────────┼────────────────────────┤
 │ docs/PRODUCT.md (se único)                                                                                                                      │ Duplicatas na raiz                                 │ Mantém docs/PRODUCT.md │
 ├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────────┼────────────────────────┤
 │ AGENTS.md                                                                                                                                       │ Se já aponta para impeccable_workflow              │ Mantém                 │
 └─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┴────────────────────────────────────────────────────┴────────────────────────┘

 ────────────────────────────────────────────────────────────────────────────────

 ### 🚀 Próximos passos sugeridos

 1. Executar init no alvo para gravar/atualizar PRODUCT.md (se ainda faltando fatos confirmados).
 2. Rodar detect para garantir zero anti‑patterns.
 3. Popularizar polish (layout, tipografia, interações, acessibilidade).
 4. Commit + push após cada limpeza.

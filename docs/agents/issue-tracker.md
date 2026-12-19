# Issue tracker — Local markdown

Issues deste repositório são trackadas como arquivos Markdown locais, sem depender de GitHub Issues ou de qualquer tracker externo.

## Convenção

Cada issue é um arquivo em `.scratch/<feature>/<slug>.md`, onde `<feature>` é o contexto ou tema da issue (ex.: `apostilas`, `design-system`, `geracao-de-paginas`) e `<slug>` é um nome curto em kebab-case.

Exemplo de caminho:

```
.scratch/apostilas/atualizar-passo-8.md
```

## Formato sugerido de cada issue

Cada arquivo markdown deve conter, no mínimo:

```markdown
# Título da issue

**Status:** aberto | em andamento | bloqueado | fechado
**Prioridade:** baixa | média | alta
**Área:** <feature>

## Contexto

Descreva o problema ou oportunidade.

## O que precisa ser feito

Lista de tarefas ou etapas.

## Critérios de aceite

Condições para considerar a issue resolvida.

## Notas

Observações adicionais.
```

## Como usar

- Criar issue: adicione um novo arquivo `.scratch/<feature>/<slug>.md`.
- Listar issues: `ls .scratch/` ou `find .scratch -name '*.md'`.
- Fechar issue: mude o campo `Status:` para `fechado` ou mova/arquive o arquivo.

Este tracker funciona offline e não requer autenticação nem API externa.

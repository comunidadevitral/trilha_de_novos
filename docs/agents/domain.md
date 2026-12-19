# Domain docs — single-context

Este repositório usa o layout **single-context** de documentação de domínio: um único `GLOSSARY.md` na raiz e ADRs em `docs/adr/`.

## Layout

```
GLOSSARY.md          # glossário único de termos do domínio (raiz do repo)
docs/adr/            # Decision Records (arquitetura e decisões)
```

## Regras para consumir

1. **GLOSSARY.md** é a fonte única de verdade para termos do domínio (ex.: "passo", "apostila", "token de busca", "ocultar_secoes"). Antes de introduzir um novo termo, verifique se já existe no glossário.
2. **docs/adr/** guarda decisões de arquitetura. Cada ADR é um arquivo markdown numerado (ex.: `0001-usar-html-puro.md`) com contexto, decisão e consequências.
3. Ao criar ou editar código, consulte o glossário para usar a mesma terminologia já estabelecida no projeto.
4. Não crie `GLOSSARY-MAP.md` nem glossários por contexto: este repo não é monorepo, então o single-context basta.

Se precisar expandir para múltiplos contextos no futuro, avalie a migração para `GLOSSARY-MAP.md` + `GLOSSARY.md` por contexto.

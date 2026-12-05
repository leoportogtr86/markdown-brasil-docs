# DocView — plano de implementação

## Fluxo obrigatório por funcionalidade

Antes de implementar cada item, criar `specs/NN-nome/requirements.md`, `design.md` e `tasks.md`. A ordem de trabalho é: esclarecer objetivo → escrever critérios de aceite → revisar dependências e riscos → aprovar design → decompor tarefas → implementar em fatias → validar → registrar decisões.

## Fase 1 — Base confiável (semanas 1–3)

- [ ] `F01` Salvamento automático e recuperação. Base para qualquer fluxo diário.
- [ ] `F02` Espaço de trabalho com múltiplos documentos. Depende do modelo de persistência de F01.
- [ ] `F03` Sumário e navegação estrutural. Entrega rápida e estabelece mapeamento entre fonte e renderização.

Marco: o usuário consegue manter e navegar por um conjunto de documentos sem perder trabalho.

## Fase 2 — Produtividade de edição (semanas 4–6)

- [ ] `F04` Rolagem sincronizada e modos de foco. Usa o mapeamento estrutural de F03.
- [ ] `F05` Paleta de comandos e atalhos. Cria o registro central de ações.
- [ ] `F07` Busca e substituição avançadas. Integra-se ao histórico e ao desfazer.

Marco: tarefas frequentes podem ser executadas rapidamente, inclusive só com teclado.

## Fase 3 — Qualidade e reutilização (semanas 7–9)

- [ ] `F06` Lint e correções rápidas. Começar com cinco regras de alto valor.
- [ ] `F08` Modelos e snippets. Incluir nota, reunião, README, ADR e pacote de spec.
- [ ] `F09` Diagramas e fórmulas. Carregamento sob demanda e exportações verificadas.

Marco: documentos recorrentes ganham consistência e revisão assistida.

## Fase 4 — SDD integrado (semanas 10–11)

- [ ] `F10` Kit Spec-Driven Development.
- [ ] Gerar matriz de rastreabilidade requisito → design → tarefa → teste.
- [ ] Validar o kit criando a própria próxima spec do DocView com ele.

Marco: o DocView cria, revisa e exporta pacotes completos de especificação.

## Ordem de priorização

1. F01 — salvamento e recuperação
2. F02 — múltiplos documentos
3. F03 — sumário
4. F04 — rolagem e modos
5. F05 — comandos e atalhos
6. F07 — busca e substituição
7. F06 — lint
8. F08 — modelos
9. F09 — diagramas e fórmulas
10. F10 — kit SDD

## Gate de entrega de cada fase

- [ ] Critérios de aceite demonstráveis.
- [ ] Requisitos rastreados até tarefas e testes.
- [ ] Build e testes sem regressões.
- [ ] Navegação por teclado verificada.
- [ ] Migração e recuperação de dados testadas quando aplicável.
- [ ] Documentação e decisões atualizadas.

# DocView — desenho da evolução

## Princípios

1. Local-first: texto, preferências e histórico permanecem no dispositivo por padrão.
2. Camadas independentes: edição, análise, renderização, persistência e exportação não devem se acoplar.
3. Entrega incremental: cada fatia precisa ser útil e publicável isoladamente.
4. Rastreabilidade: requisito → decisão de design → tarefa → teste.

## Componentes propostos

- `DocumentStore`: documentos, rascunhos, histórico e migrações no IndexedDB.
- `EditorSession`: seleção, desfazer, atalhos, busca e sincronização de rolagem.
- `MarkdownPipeline`: parse, sanitização, âncoras, Mermaid, fórmulas e exportação.
- `DiagnosticsEngine`: regras de lint, localização e correções rápidas.
- `TemplateLibrary`: modelos nativos e personalizados com variáveis.
- `SpecWorkspace`: geração e validação dos três artefatos de SDD.
- `CommandRegistry`: catálogo único de ações usado pela paleta, menus e atalhos.

## Decisões de arquitetura

- Persistência local versionada para evitar perda de dados e permitir evolução do formato.
- Processamento pesado executado fora do fluxo principal quando necessário, preservando a digitação.
- Recursos de renderização adicionais carregados sob demanda para manter a abertura rápida.
- Cada regra de lint e comando será uma unidade registrável e testável.
- O kit SDD usará IDs estáveis (`REQ-001`, `DES-001`, `TASK-001`) e uma matriz de cobertura calculada.

## Estratégia de testes

- Unidade: parser de estrutura, regras de lint, modelos, IDs e migrações.
- Integração: documento → pré-visualização → exportação; requisito → tarefa → cobertura.
- Fluxo: restauração de rascunho, múltiplos documentos, desfazer e geração do pacote SDD.
- Regressão: PDF, Word, HTML, importação `.md`, sanitização e acessibilidade por teclado.

## Métricas de sucesso

- Zero perda de conteúdo em cenários de recarga e fechamento inesperado cobertos pelos testes.
- Abertura inicial e digitação sem regressão perceptível em documento de 1 MB.
- 100% dos requisitos do kit SDD ligados a ao menos uma tarefa e um critério de aceite.
- Exportações equivalentes à pré-visualização nos casos de teste suportados.

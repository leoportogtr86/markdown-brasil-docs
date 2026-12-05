# DocView — requisitos do roadmap

## Objetivo

Evoluir o DocView de um editor individual para um ambiente diário de trabalho com Markdown, mantendo privacidade local, rapidez e exportação confiável.

## Requisitos funcionais

### F01 — Salvamento automático e recuperação

- Quando o conteúdo mudar, o sistema deve salvar um rascunho local sem interromper a digitação.
- Ao reabrir o site, o sistema deve oferecer a restauração do último rascunho.
- O usuário deve poder descartar definitivamente um rascunho.

### F02 — Espaço de trabalho com múltiplos documentos

- O usuário deve poder criar, renomear, duplicar, alternar e excluir documentos locais.
- O sistema deve sinalizar alterações ainda não persistidas.
- A exclusão deve exigir confirmação e oferecer desfazer durante a sessão.

### F03 — Sumário e navegação estrutural

- O sistema deve gerar um sumário a partir dos títulos H1–H6.
- Ao selecionar um item, editor e pré-visualização devem navegar para a seção correspondente.
- Títulos repetidos devem gerar âncoras únicas e previsíveis.

### F04 — Rolagem sincronizada e modos de foco

- O usuário deve poder ativar ou desativar a rolagem sincronizada entre editor e pré-visualização.
- O usuário deve poder escolher os modos editor, dividido e somente leitura.
- A preferência deve ser lembrada no dispositivo.

### F05 — Paleta de comandos e atalhos

- A paleta deve permitir encontrar ações por nome e teclado.
- Atalhos essenciais devem cobrir formatação, abertura de arquivo, exportação, busca e troca de modo.
- Atalhos não devem conflitar com recursos críticos do navegador.

### F06 — Qualidade: lint e correções rápidas

- O sistema deve apontar problemas de estrutura, como níveis de título saltados, links vazios e imagens sem texto alternativo.
- Cada diagnóstico deve indicar linha, severidade e sugestão.
- Regras seguras devem oferecer correção automática com prévia da mudança.

### F07 — Busca e substituição avançadas

- O usuário deve poder buscar texto literal, diferenciar maiúsculas e usar expressões regulares.
- Resultados devem indicar quantidade e posição.
- Substituir tudo deve oferecer desfazer como uma única operação.

### F08 — Modelos e snippets reutilizáveis

- O sistema deve oferecer modelos para nota, reunião, README, ADR e pacote de spec.
- O usuário deve poder criar e editar modelos locais.
- Variáveis como título e data devem ser resolvidas antes da inserção.

### F09 — Diagramas e fórmulas

- Blocos Mermaid e expressões matemáticas devem ser renderizados na pré-visualização.
- Erros de sintaxe devem aparecer no bloco afetado sem quebrar o restante do documento.
- PDF e HTML devem preservar o resultado renderizado.

### F10 — Kit Spec-Driven Development

- Um assistente deve criar `requirements.md`, `design.md` e `tasks.md` a partir de um objetivo.
- Requisitos devem receber identificadores estáveis e critérios de aceite verificáveis.
- Design e tarefas devem referenciar os requisitos cobertos, permitindo identificar lacunas de rastreabilidade.
- O pacote deve ser exportável como arquivos Markdown separados ou arquivo compactado.

## Requisitos não funcionais

- O conteúdo deve continuar sendo processado localmente por padrão.
- A digitação deve permanecer fluida em documentos de até 1 MB.
- Novos controles devem ser utilizáveis por teclado e ter nomes acessíveis.
- Recursos opcionais devem degradar de forma segura quando houver erro de renderização.
- Toda funcionalidade deve possuir critérios de aceite e testes proporcionais ao risco.

## Definição de pronto

Uma funcionalidade está pronta quando requisitos e design estão aprovados, tarefas concluídas, critérios de aceite verificados, acessibilidade básica validada, documentação atualizada e nenhum regresso ocorre nas exportações existentes.

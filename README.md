# DocView

**Site no GitHub Pages:** [Abrir DocView](https://leoportogtr86.github.io/markdown-brasil-docs/)

Editor responsivo em português para visualizar Markdown e convertê-lo em documentos estilizados. A aplicação mostra a pré-visualização instantaneamente e exporta para PDF, Word (`.doc`) e HTML, sem enviar o conteúdo a servidores.

## Recursos

- Editor Markdown com opção de colar, digitar ou importar arquivos `.md`
- Atalhos para títulos, negrito, listas, citações, código e tabelas
- Pré-visualização instantânea com HTML sanitizado
- Exportação para PDF, Word e HTML com nome de arquivo configurável
- Impressão otimizada, mensagens de sucesso/erro e opção de limpar/restaurar conteúdo
- Layout responsivo, navegação por teclado, foco visível e suporte a movimento reduzido

## Executar localmente

Requisitos: Node.js 22.13 ou superior e npm.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` no navegador.

## Validar e gerar a versão de produção

```bash
npm test
```

O teste gera a versão de produção e verifica renderização, metadados, segurança do preview, exportações, impressão e regras responsivas.

## Como usar

1. Cole ou escreva Markdown no painel esquerdo, ou use **Importar .md** para selecionar um arquivo do computador.
2. Confira o resultado no painel de pré-visualização.
3. Ajuste o nome do arquivo.
4. Escolha PDF, Word ou HTML; use o botão de impressão quando preferir imprimir diretamente.


[Visitar o site publicado](https://markdown-brasil-docs.leoporto.chatgpt.site)

## Sobre esta cópia

Exportação do código da versão 7 do site. Este repositório não altera nem republica o site hospedado e não inclui credenciais nem dados de produção.

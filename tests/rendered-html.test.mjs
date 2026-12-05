import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renderiza a aplicação e o exemplo de Markdown", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<html[^>]+lang="pt-BR"/i);
  assert.match(html, /DocView — Visualizador e editor de Markdown/i);
  assert.match(html, /Transforme Markdown em documentos prontos para compartilhar/i);
  assert.match(html, /Relatório de acompanhamento/i);
  assert.match(html, /Pré-visualização/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});

test("mantém os principais fluxos e proteções no código", async () => {
  const [page, css, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);
  assert.match(page, /DOMPurify\.sanitize/);
  assert.match(page, /runExport\("pdf"\)/);
  assert.match(page, /html2pdf\.js/);
  assert.match(page, /pagebreak:/);
  assert.match(page, /getNumberOfPages/);
  assert.match(page, /runExport\("doc"\)/);
  assert.match(page, /runExport\("html"\)/);
  assert.match(page, /Ocultar editor/);
  assert.match(page, /Mostrar editor/);
  assert.match(page, /aria-controls="markdown-editor"/);
  assert.match(page, /Importar \.md/);
  assert.match(page, /accept="\.md,text\/markdown,text\/plain"/);
  assert.match(page, /await file\.text\(\)/);
  assert.match(page, /5 \* 1024 \* 1024/);
  assert.match(page, /window\.print\(\)/);
  assert.match(page, /aria-live="polite"/);
  assert.match(page, /safeName/);
  assert.match(css, /@media\(max-width:560px\)/);
  assert.match(css, /@media print/);
  assert.match(css, /pdf-export-document/);
  assert.match(css, /page-break-inside:avoid/);
  assert.match(css, /display:inline-block!important/);
  assert.match(css, /background:#f5f6f8!important/);
  assert.match(css, /vertical-align:-\.08em!important/);
  assert.match(css, /panels\.preview-only/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(layout, /lang="pt-BR"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});

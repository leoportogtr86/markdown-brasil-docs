"use client";

import { type ChangeEvent, useCallback, useMemo, useRef, useState } from "react";
import DOMPurify from "dompurify";
import { marked } from "marked";
import {
  Bold,
  Braces,
  Check,
  ChevronDown,
  Code2,
  Download,
  Eraser,
  FileCode2,
  FileText,
  FileUp,
  Heading2,
  List,
  PanelLeftClose,
  PanelLeftOpen,
  Printer,
  Quote,
  Redo2,
  Table2,
} from "lucide-react";

const EXAMPLE = `# Relatório de acompanhamento

## Resumo executivo

Este documento apresenta os **principais resultados** do período e os próximos passos do projeto.

> Transparência e clareza transformam informação em decisões melhores.

### Destaques

- Entrega da primeira etapa concluída
- Índice de satisfação de **92%**
- Próxima revisão prevista para agosto

| Indicador | Meta | Resultado |
| --- | ---: | ---: |
| Atendimento | 1.000 | 1.148 |
| Satisfação | 90% | 92% |
| Prazo médio | 5 dias | 4 dias |

Para mais informações, consulte a [documentação do Markdown](https://www.markdownguide.org/).

\`\`\`javascript
const status = "Concluído";
console.log(status);
\`\`\`
`;

type Notice = { kind: "success" | "error"; text: string } | null;

marked.setOptions({ gfm: true, breaks: true });

function safeName(value: string) {
  return (
    value
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9-_ ]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "documento"
  );
}

function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 500);
}

function documentShell(content: string, title: string) {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title.replace(/[<>&"]/g, "")}</title><style>
body{font-family:Arial,sans-serif;color:#1b1b1b;line-height:1.68;max-width:820px;margin:48px auto;padding:0 32px}h1,h2,h3{color:#1351b4;line-height:1.25}h1{font-size:30px;border-bottom:3px solid #ffcd07;padding-bottom:12px}h2{font-size:23px;margin-top:32px}h3{font-size:19px;margin-top:26px}a{color:#1351b4}blockquote{margin:24px 0;padding:14px 20px;border-left:5px solid #ffcd07;background:#f8f8f8}table{width:100%;border-collapse:collapse;margin:24px 0}th{background:#e8f1ff;color:#071d41;text-align:left}th,td{border:1px solid #c5c5c5;padding:10px 12px}pre{background:#071d41;color:#f8f8f8;padding:18px;border-radius:8px;overflow:auto}code{font-family:Consolas,monospace}p code,li code{display:inline-block;width:auto;max-width:100%;background:#f5f6f8;border:1px solid #e7e9ed;padding:0 3px;line-height:1.18;vertical-align:-.08em;border-radius:3px;white-space:normal;overflow-wrap:anywhere}img{max-width:100%}@media print{body{margin:0;max-width:none}}
</style></head><body>${content}</body></html>`;
}

export default function Home() {
  const [markdown, setMarkdown] = useState(EXAMPLE);
  const [fileName, setFileName] = useState("relatorio-de-acompanhamento");
  const [notice, setNotice] = useState<Notice>(null);
  const [exporting, setExporting] = useState<string | null>(null);
  const [editorVisible, setEditorVisible] = useState(true);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLElement>(null);

  const rendered = useMemo(() => {
    if (!markdown.trim()) return "";
    const html = String(marked.parse(markdown));
    return typeof window === "undefined" ? html : DOMPurify.sanitize(html);
  }, [markdown]);

  const stats = useMemo(() => {
    const words = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;
    return { words, chars: markdown.length };
  }, [markdown]);

  const showNotice = useCallback((next: Notice) => {
    setNotice(next);
    window.setTimeout(() => setNotice(null), 4200);
  }, []);

  function insert(before: string, after = "", placeholder = "texto") {
    const field = editorRef.current;
    if (!field) return;
    const start = field.selectionStart;
    const end = field.selectionEnd;
    const selected = markdown.slice(start, end) || placeholder;
    const next = markdown.slice(0, start) + before + selected + after + markdown.slice(end);
    setMarkdown(next);
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  }

  async function importMarkdownFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".md")) {
      showNotice({ kind: "error", text: "Selecione um arquivo no formato .md." });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showNotice({ kind: "error", text: "O arquivo deve ter no máximo 5 MB." });
      return;
    }

    try {
      const content = await file.text();
      if (!content.trim()) {
        showNotice({ kind: "error", text: "O arquivo Markdown está vazio." });
        return;
      }
      setMarkdown(content);
      setFileName(file.name.replace(/\.md$/i, ""));
      setEditorVisible(true);
      showNotice({ kind: "success", text: `${file.name} importado com sucesso.` });
      requestAnimationFrame(() => editorRef.current?.focus());
    } catch (error) {
      console.error(error);
      showNotice({ kind: "error", text: "Não foi possível ler o arquivo Markdown." });
    }
  }

  async function runExport(kind: "pdf" | "doc" | "html") {
    if (!markdown.trim() || !previewRef.current) {
      showNotice({ kind: "error", text: "Adicione algum conteúdo antes de exportar." });
      return;
    }

    const base = safeName(fileName);
    setExporting(kind);
    try {
      let successMessage = `${kind === "doc" ? "Documento Word" : kind.toUpperCase()} gerado com sucesso.`;
      if (kind === "html") {
        downloadBlob(
          new Blob([documentShell(rendered, fileName || "Documento")], { type: "text/html;charset=utf-8" }),
          `${base}.html`,
        );
      } else if (kind === "doc") {
        downloadBlob(
          new Blob([documentShell(rendered, fileName || "Documento")], { type: "application/msword;charset=utf-8" }),
          `${base}.doc`,
        );
      } else {
        const { default: html2pdf } = await import("html2pdf.js");
        const exportHost = document.createElement("div");
        const exportDocument = previewRef.current.cloneNode(true) as HTMLElement;
        exportHost.className = "pdf-export-host";
        exportDocument.className = "document-preview pdf-export-document";
        exportHost.appendChild(exportDocument);
        document.body.appendChild(exportHost);

        try {
          await document.fonts?.ready;
          const worker = html2pdf()
            .set({
              margin: [12, 12, 14, 12],
              filename: `${base}.pdf`,
              image: { type: "jpeg", quality: 0.98 },
              enableLinks: true,
              html2canvas: {
                scale: 2,
                useCORS: true,
                backgroundColor: "#ffffff",
                logging: false,
                windowWidth: 794,
                scrollX: 0,
                scrollY: 0,
              },
              jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
              pagebreak: {
                mode: ["css", "legacy"],
                avoid: ["h1", "h2", "h3", "blockquote", "pre", "tr", "li"],
              },
            } as never)
            .from(exportDocument)
            .toPdf();

          const pdf = await worker.get("pdf");
          const pageCount = pdf.internal.getNumberOfPages();
          await worker.save(`${base}.pdf`);
          successMessage = `PDF gerado com sucesso (${pageCount} ${pageCount === 1 ? "página" : "páginas"}).`;
        } finally {
          exportHost.remove();
        }
      }
      showNotice({ kind: "success", text: successMessage });
    } catch (error) {
      console.error(error);
      showNotice({ kind: "error", text: "Não foi possível gerar o arquivo. Tente novamente." });
    } finally {
      setExporting(null);
    }
  }

  return (
    <main>
      <header className="topbar">
        <div className="brand" aria-label="DocView">
          <span className="brand-mark" aria-hidden="true">D</span>
          <span><strong>Doc</strong>View</span>
        </div>
        <div className="header-note"><Check size={16} aria-hidden="true" /> Processamento local e seguro</div>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">DOCUMENTOS SIMPLES, RESULTADOS PROFISSIONAIS</p>
          <h1 id="page-title">Transforme Markdown em documentos prontos para compartilhar.</h1>
          <p>Cole ou escreva seu conteúdo, acompanhe o resultado em tempo real e exporte no formato que precisar.</p>
        </div>
        <div className="hero-decoration" aria-hidden="true"><span /><span /><span /></div>
      </section>

      <section className="workspace" aria-label="Editor e visualização">
        <div className="workspace-head">
          <div className="filename-field">
            <label htmlFor="filename">Nome do arquivo</label>
            <div><FileText size={18} aria-hidden="true" /><input id="filename" value={fileName} onChange={(e) => setFileName(e.target.value)} placeholder="meu-documento" /><span>.formato</span></div>
          </div>
          <div className="export-group" aria-label="Opções de exportação">
            <input
              ref={fileInputRef}
              className="visually-hidden"
              type="file"
              accept=".md,text/markdown,text/plain"
              onChange={importMarkdownFile}
              aria-label="Selecionar arquivo Markdown"
            />
            <button className="btn secondary import-button" onClick={() => fileInputRef.current?.click()}>
              <FileUp size={18} /> Importar .md
            </button>
            <button
              className="btn secondary view-toggle"
              onClick={() => setEditorVisible((visible) => !visible)}
              aria-controls="markdown-editor"
              aria-expanded={editorVisible}
            >
              {editorVisible ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
              {editorVisible ? "Ocultar editor" : "Mostrar editor"}
            </button>
            <button className="btn primary" onClick={() => runExport("pdf")} disabled={!!exporting}><Download size={18} />{exporting === "pdf" ? "Gerando…" : "PDF"}</button>
            <button className="btn secondary" onClick={() => runExport("doc")} disabled={!!exporting}><FileText size={18} />{exporting === "doc" ? "Gerando…" : "Word (.doc)"}</button>
            <button className="btn secondary" onClick={() => runExport("html")} disabled={!!exporting}><FileCode2 size={18} />{exporting === "html" ? "Gerando…" : "HTML"}</button>
            <button className="btn icon-btn" onClick={() => window.print()} title="Imprimir" aria-label="Imprimir documento"><Printer size={19} /></button>
          </div>
        </div>

        <div className={`panels ${editorVisible ? "" : "preview-only"}`}>
          <section id="markdown-editor" className="panel editor-panel" aria-labelledby="editor-title" hidden={!editorVisible}>
            <div className="panel-title"><div><span className="status-dot" /><h2 id="editor-title">Editor Markdown</h2></div><button className="clear-btn" onClick={() => { setMarkdown(""); showNotice({ kind: "success", text: "Conteúdo limpo." }); editorRef.current?.focus(); }}><Eraser size={16} /> Limpar</button></div>
            <div className="toolbar" aria-label="Ferramentas de formatação">
              <button onClick={() => insert("## ", "", "Título")} aria-label="Inserir título" title="Título"><Heading2 size={18} /></button>
              <button onClick={() => insert("**", "**")} aria-label="Negrito" title="Negrito"><Bold size={18} /></button>
              <button onClick={() => insert("- ", "", "Item da lista")} aria-label="Lista" title="Lista"><List size={18} /></button>
              <button onClick={() => insert("> ", "", "Citação")} aria-label="Citação" title="Citação"><Quote size={18} /></button>
              <button onClick={() => insert("`", "`")} aria-label="Código em linha" title="Código em linha"><Code2 size={18} /></button>
              <button onClick={() => insert("\n| Coluna | Valor |\n| --- | ---: |\n| Item | 10 |\n", "", "")} aria-label="Tabela" title="Tabela"><Table2 size={18} /></button>
              <span className="toolbar-spacer" />
              <button onClick={() => setMarkdown(EXAMPLE)} aria-label="Restaurar exemplo" title="Restaurar exemplo"><Redo2 size={18} /></button>
            </div>
            <textarea ref={editorRef} value={markdown} onChange={(e) => setMarkdown(e.target.value)} spellCheck="true" aria-label="Conteúdo em Markdown" placeholder="# Comece com um título…" />
            <div className="editor-stats"><span>{stats.words} palavras</span><span>{stats.chars} caracteres</span><span className="markdown-tag"><Braces size={14} /> Markdown</span></div>
          </section>

          <section className="panel preview-panel" aria-labelledby="preview-title">
            <div className="panel-title"><div><span className="status-dot live" /><h2 id="preview-title">Pré-visualização</h2></div><span className="live-label">Atualização instantânea</span></div>
            <div className="preview-scroll">
              {rendered ? (
                <article ref={previewRef} className="document-preview" dangerouslySetInnerHTML={{ __html: rendered }} />
              ) : (
                <div className="empty-state" role="status"><FileText size={38} /><h3>Seu documento aparecerá aqui</h3><p>Digite ou cole Markdown no editor para começar.</p></div>
              )}
            </div>
          </section>
        </div>
      </section>

      <section className="help-strip" aria-label="Dicas de uso">
        <div><span>1</span><p><strong>Escreva ou cole</strong>Use a barra de ferramentas ou Markdown.</p></div>
        <div><span>2</span><p><strong>Revise ao vivo</strong>Confira a formatação instantaneamente.</p></div>
        <div><span>3</span><p><strong>Exporte</strong>Baixe em PDF, Word ou HTML.</p></div>
        <button className="syntax-link" onClick={() => insert("\n## Novo título\n", "", "")}><ChevronDown size={16} /> Experimentar um título</button>
      </section>

      <footer><p>DocView — visualize e compartilhe documentos com simplicidade.</p><p>Seu conteúdo é processado somente neste dispositivo.</p></footer>

      <div className={`notice ${notice?.kind ?? ""}`} role="status" aria-live="polite" aria-atomic="true">
        {notice && <><span>{notice.kind === "success" ? <Check size={18} /> : "!"}</span>{notice.text}</>}
      </div>
    </main>
  );
}

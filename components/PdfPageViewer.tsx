"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

type PdfJsModule = typeof import("pdfjs-dist");

let pdfjsPromise: Promise<PdfJsModule> | null = null;
const documentCache = new Map<string, Promise<PDFDocumentProxy>>();

function loadPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist").then((pdfjs) => {
      // The worker is served from /public so it works identically in dev and production.
      pdfjs.GlobalWorkerOptions.workerSrc = "/vendor/pdf.worker.min.mjs";
      return pdfjs;
    });
  }

  return pdfjsPromise;
}

function loadDocument(file: string, onProgress?: (percent: number) => void) {
  const cached = documentCache.get(file);
  if (cached) return cached;

  const task = loadPdfJs().then((pdfjs) => {
    const loadingTask = pdfjs.getDocument({ url: encodeURI(file) });
    loadingTask.onProgress = ({ loaded, total }: { loaded: number; total: number }) => {
      if (total > 0 && onProgress) {
        onProgress(Math.min(99, Math.round((loaded / total) * 100)));
      }
    };
    return loadingTask.promise;
  });

  documentCache.set(file, task);
  task.catch(() => documentCache.delete(file));
  return task;
}

interface Props {
  file: string;
  page: number;
  pages: number;
  label: string;
  className?: string;
}

/**
 * Renders one page of a project-specific PDF slice with PDF.js.
 * Documents are cached per file, so moving between pages only re-renders
 * the canvas instead of re-downloading the PDF.
 */
export function PdfPageViewer({ file, page, pages, label, className = "" }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const measure = () => setWidth(node.clientWidth);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!width) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;

    const render = async () => {
      setStatus("loading");
      setProgress(0);

      try {
        const document = await loadDocument(file, (percent) => {
          if (!cancelled) setProgress(percent);
        });

        if (cancelled) return;

        const pageNumber = Math.min(Math.max(page, 1), document.numPages);
        const pdfPage = await document.getPage(pageNumber);

        if (cancelled) return;

        const baseViewport = pdfPage.getViewport({ scale: 1 });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const scale = (width / baseViewport.width) * pixelRatio;
        const viewport = pdfPage.getViewport({ scale });
        const canvas = canvasRef.current;

        if (!canvas) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        const context = canvas.getContext("2d", { alpha: false });
        if (!context) throw new Error("Canvas 2D context is unavailable.");

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);

        const currentRender = pdfPage.render({ canvasContext: context, viewport });
        renderTask = currentRender;
        await currentRender.promise;

        if (!cancelled) {
          setProgress(100);
          setStatus("ready");
        }
      } catch (error) {
        if (cancelled) return;
        if ((error as { name?: string }).name === "RenderingCancelledException") return;
        console.error("Unable to render PDF page", error);
        setStatus("error");
      }
    };

    void render();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [file, page, width]);

  return (
    <div
      ref={containerRef}
      className={`relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-[#e9e5dc] ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-label={`${label} - page ${page} of ${pages}`}
        role="img"
        className={`block h-auto w-full transition-opacity duration-500 ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        aria-live="polite"
        className={`absolute inset-0 flex items-center justify-center bg-[#11100f] px-6 text-paper transition-opacity duration-300 ${
          status === "ready" ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {status === "error" ? (
          <div className="max-w-xs text-center">
            <p className="text-[10px] tracking-[0.25em] text-paper/50">PDF UNAVAILABLE</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/80">
              The preview could not be loaded. You can still open the sliced PDF directly.
            </p>
            <a
              href={file}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex border border-paper/30 px-4 py-2 text-[10px] tracking-[0.2em] text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              OPEN PDF â†—
            </a>
          </div>
        ) : (
          <div className="w-52">
            <p className="text-[10px] uppercase tracking-[0.28em] text-paper/50">Preparing page</p>
            <p className="mt-2 font-display text-xl">
              {page} <span className="text-paper/30">/ {pages}</span>
            </p>
            <div className="mt-4 h-px w-full bg-paper/20">
              <div
                className="h-px bg-paper transition-[width] duration-300"
                style={{ width: `${Math.max(progress, 8)}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}





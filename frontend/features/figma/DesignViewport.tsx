"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";

export function DesignViewport({ children, mobile, width, height, mobileWidth, mobileHeight, sharedShell = false }: {
  children: ReactNode;
  mobile?: ReactNode;
  width: number;
  height: number;
  mobileWidth?: number;
  mobileHeight?: number;
  sharedShell?: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(width);
  const [status, setStatus] = useState("");
  const [zoom, setZoom] = useState(false);
  const useMobile = Boolean(mobile && mobileWidth && mobileHeight && available < 768);
  const shell = sharedShell;
  const sceneWidth = useMobile ? mobileWidth! : width;
  const sceneHeight = useMobile ? mobileHeight! : height;
  const scale = zoom ? 1 : Math.min(1, available / sceneWidth);
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    let cancelled = false;
    const fitTextToFigmaBoxes = async () => {
      await document.fonts.ready;
      if (cancelled) return;
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) return;
      element.querySelectorAll<HTMLElement>(".figma-text[data-base-font-size]").forEach((node) => {
        const baseSize = Number(node.dataset.baseFontSize) || 14;
        const baseLineHeight = Number(node.dataset.baseLineHeight) || baseSize * 1.35;
        const maxLines = Number(node.dataset.maxLines) || 1;
        const width = node.getBoundingClientRect().width / Math.max(scale, 0.01);
        const computed = getComputedStyle(node);
        const weight = computed.fontWeight || "400";
        const text = (node.textContent || "").trim();
        if (!text || !width) return;

        const lineCount = (fontSize: number) => {
          context.font = `${weight} ${fontSize}px Vazirmatn`;
          return text.split("\n").reduce((total, paragraph) => {
            const words = paragraph.split(/\s+/).filter(Boolean);
            if (!words.length) return total + 1;
            let lines = 1;
            let line = "";
            for (const word of words) {
              const candidate = line ? `${line} ${word}` : word;
              if (context.measureText(candidate).width <= width || !line) {
                line = candidate;
              } else {
                lines += 1;
                line = word;
              }
            }
            return total + lines;
          }, 0);
        };

        let fittedSize = baseSize;
        const minimumSize = Math.max(8, baseSize * 0.58);
        while (fittedSize > minimumSize && lineCount(fittedSize) > maxLines) fittedSize -= 0.5;
        fittedSize = Math.max(minimumSize, fittedSize);
        const fittedLineHeight = Math.max(fittedSize * 1.25, baseLineHeight * fittedSize / baseSize);
        node.style.setProperty("--figma-fitted-font-size", `${fittedSize}px`);
        node.style.setProperty("--figma-fitted-line-height", `${fittedLineHeight}px`);
      });
    };
    void fitTextToFigmaBoxes();
    return () => { cancelled = true; };
  }, [available, children, mobile, scale]);
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 2800);
    return () => window.clearTimeout(timer);
  }, [status]);

  function handleAction(event: MouseEvent) {
    const button = (event.target as Element).closest<HTMLButtonElement>("button[data-mock-action]");
    if (!button) return;
    const label = button.dataset.mockAction ?? "گزینه";
    const pressed = button.getAttribute("aria-pressed") === "true";
    const tabs = button.closest("[data-layer-name*='Tabs'], [data-layer-name*='Quick Filter']");
    if (tabs) tabs.querySelectorAll("button[aria-pressed='true']").forEach(
      (control) => control.setAttribute("aria-pressed", "false"),
    );
    button.setAttribute("aria-pressed", String(!pressed));
    setStatus(`${label} · پیش‌نمایش`);
  }

  return <main ref={viewport} dir="rtl" className={`figma-viewport ${shell ? "figma-viewport--shell" : ""}`} onClick={handleAction}>
    <div className="figma-scroll" dir="ltr">
      <div className="figma-scaled" style={{ width: sceneWidth * scale, height: sceneHeight * scale }}>
        <div style={{
          width: sceneWidth,
          height: sceneHeight,
          "--scene-scale": scale,
        } as CSSProperties} className={shell ? "figma-scene figma-scene--shared-shell" : "figma-scene"}>
          {useMobile ? mobile : children}
        </div>
      </div>
    </div>
    {available < 768 && available < sceneWidth && (
      <button type="button" className="figma-zoom" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
        {zoom ? "اندازهٔ متناسب" : "اندازهٔ اصلی"}
      </button>
    )}
    <div className="figma-status" role="status" hidden={!status}>{status}</div>
  </main>;
}

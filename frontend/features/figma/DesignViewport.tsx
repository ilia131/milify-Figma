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
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 2800);
    return () => window.clearTimeout(timer);
  }, [status]);

  const useMobile = Boolean(mobile && mobileWidth && mobileHeight && available < 768);
  const shell = sharedShell;
  const sceneWidth = useMobile ? mobileWidth! : width;
  const sceneHeight = useMobile ? mobileHeight! : height;
  const scale = zoom ? 1 : Math.min(1, available / sceneWidth);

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

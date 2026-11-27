import LoginForm from "@/components/Login/LoginForm";
import RegisterForm from "@/app/auth/register/page";
import Link from "next/link";
import type { CSSProperties } from "react";
import { destinations, frameDestinations } from "./mock-navigation";
import { frameHref } from "./routes";

type Shape = [path: string, fill: string, rule: "evenodd" | "nonzero"];

export interface Layer {
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  css?: CSSProperties;
  text?: string;
  role?: string;
  vector?: Shape[];
  children?: Layer[];
}

function layerText(layer: Layer): string {
  return layer.text ?? layer.children?.map(layerText).filter(Boolean).join(" ") ?? "";
}

function destination(label: string, frame: string, name: string) {
  const rules = [...(frameDestinations[frame] ?? []), ...destinations];
  const match = rules.find(([pattern]) => pattern.test(label));
  if (match) return match[1];
  return rules.find(([pattern]) => pattern.test(name))?.[1];
}

export function DesignLayer({ layer, frame, interactive = true, hideSharedChrome = false }: {
  layer: Layer;
  frame: string;
  interactive?: boolean;
  hideSharedChrome?: boolean;
}) {
  const { id, role, children, css, text, vector, name, x, y, w, h } = layer;
  const hiddenChromeNames = new Set([
    "Header",
    "Nav",
    "Aside",
    "Aside - PersistentRightSidebar",
    "Footer - FixedBottomAudioPlayer",
  ]);
  if (hideSharedChrome && hiddenChromeNames.has(name)) return null;
  const action = interactive && (role === "link" || role === "button" || role === "input");
  const props = {
    "data-layer": id,
    "data-layer-name": name,
    className: text !== undefined ? "figma-layer figma-text" : "figma-layer",
    style: { left: x, top: y, width: w, height: h, ...css },
  };
  if (frame === "login" && name === "Right / Central Glassmorphic Authentication Card") {
    return <section {...props} dir="rtl" style={{ ...props.style, padding: 40, overflowY: "auto" }}>
      <h1>ورود به میلی‌فای</h1>
      <LoginForm />
    </section>;
  }
  if (frame === "register" && name === "RIGHT COLUMN (Comprehensive Registration Form)") {
    return <section {...props} dir="rtl" style={{ ...props.style, overflowY: "auto" }}>
      <RegisterForm />
    </section>;
  }
  if (text !== undefined) {
    const fontSize = Number(css?.fontSize) || 14;
    const sourceLineHeight = css?.lineHeight;
    const lineHeight = typeof sourceLineHeight === "string"
      ? sourceLineHeight.endsWith("%")
        ? fontSize * Number.parseFloat(sourceLineHeight) / 100
        : Number.parseFloat(sourceLineHeight) || fontSize * 1.35
      : typeof sourceLineHeight === "number"
        ? sourceLineHeight * fontSize
        : fontSize * 1.35;
    const maxLines = Math.max(1, Math.floor(h / lineHeight + 0.05));
    return <span {...props} data-base-font-size={fontSize} data-base-line-height={lineHeight}
      data-max-lines={maxLines} dir="auto">{text}</span>;
  }
  if (vector?.length) return (
    <svg {...props} aria-hidden="true" focusable="false">
      {vector.map(([d, fill, rule], index) => <path key={index} d={d} fill={fill} fillRule={rule} />)}
    </svg>
  );
  const content = children?.map((child) => (
    <DesignLayer key={child.id} layer={child} frame={frame} interactive={interactive && !action} hideSharedChrome={hideSharedChrome} />
  ));
  if (action) {
    const description = name.split(" - ")[1];
    const textLabel = layerText(layer).trim();
    const label = description || textLabel || (role === "input" ? "ورودی" : "گزینه");
    if (role === "input") {
      const inputType = /رمز|password/i.test(label) ? "password" : /ایمیل|email/i.test(label) ? "email" : "text";
      return <div {...props} className="figma-layer figma-input-layer">
        {content}
        <input dir="auto" className="figma-input" type={inputType} aria-label={label} placeholder=" " autoComplete="off" />
      </div>;
    }
    const target = destination(label, frame, name);
    if (target && target !== frame) {
      return <Link {...props} aria-label={label} href={frameHref(target)} prefetch={false}>{content}</Link>;
    }
    return <button {...props} type="button" aria-label={label} data-mock-action={label}>{content}</button>;
  }
  const Tag = role === "header" || role === "footer" || role === "aside" || role === "nav" ? role : "div";
  return <Tag {...props}>{content}</Tag>;
}

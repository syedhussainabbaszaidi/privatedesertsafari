"use client";

import { useEffect, useRef } from "react";

type ScriptItem = { src?: string; code?: string };
const BASE = "/smartpointtourism";

export default function LegacyPage({ html, scripts }: { html: string; scripts: ScriptItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cancelled = false;
    const injected: HTMLScriptElement[] = [];
    async function run() {
      for (const item of scripts) {
        if (cancelled) return;
        const script = document.createElement("script");
        script.async = false;
        if (item.src) {
          script.src = item.src.startsWith("http") || item.src.startsWith("/") ? item.src : BASE + "/" + item.src.replace(/^\.\//, "");
          await new Promise<void>(resolve => {
            script.onload = () => resolve();
            script.onerror = () => resolve();
            document.body.appendChild(script);
          });
        } else {
          script.text = item.code || "";
          document.body.appendChild(script);
        }
        injected.push(script);
      }
      // Next.js mounts this legacy HTML after the browser's real DOMContentLoaded
      // event. Replay it once after every legacy dependency has loaded so the
      // original theme initializers (mobile drawer, sliders, filters, etc.) run.
      if (!cancelled) {
        document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
      }
    }
    void run();
    return () => {
      cancelled = true;
      injected.forEach(script => script.remove());
    };
  }, [scripts]);
  return <div ref={root} dangerouslySetInnerHTML={{ __html: html }} />;
}

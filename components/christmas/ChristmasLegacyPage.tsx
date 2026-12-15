"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import parse, { attributesToProps } from "html-react-parser";
import type { ComponentProps } from "react";

type ScriptItem = { src?: string; code?: string };
const BASE = "/smartpointtourism";

export default function ChristmasLegacyPage({ html, scripts }: { html: string; scripts: ScriptItem[] }) {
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
          script.src = item.src.startsWith("http") || item.src.startsWith("/")
            ? item.src
            : BASE + "/" + item.src.replace(/^\.\//, "");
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
      if (!cancelled) document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
    }

    void run();
    return () => {
      cancelled = true;
      injected.forEach(script => script.remove());
    };
  }, [scripts]);

  const content = parse(html, {
    replace(node) {
      if (node.type !== "tag" || node.name !== "img") return;
      const props = attributesToProps(node.attribs) as unknown as ComponentProps<typeof Image>;
      return (
        <Image
          {...props}
          src={node.attribs.src || ""}
          alt={node.attribs.alt || ""}
          width={1200}
          height={800}
          unoptimized
        />
      );
    }
  });

  return <div ref={root}>{content}</div>;
}

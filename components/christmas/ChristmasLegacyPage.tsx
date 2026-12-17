"use client";

import { MouseEvent, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import parse, { attributesToProps } from "html-react-parser";
import type { ComponentProps } from "react";

type ScriptItem = { src?: string; code?: string };
const BASE = "/privatedesertsafari";

export default function ChristmasLegacyPage({ html, scripts }: { html: string; scripts: ScriptItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();

  function handleInternalNavigation(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest("a");
    if (!anchor || !root.current?.contains(anchor)) return;
    if (anchor.target && anchor.target.toLowerCase() !== "_self") return;
    if (anchor.hasAttribute("download")) return;
    const rawHref = anchor.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#") || /^(mailto:|tel:|sms:|javascript:)/i.test(rawHref)) return;
    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin) return;
    if (destination.pathname !== BASE && !destination.pathname.startsWith(BASE + "/")) return;
    event.preventDefault();
    const routePath = destination.pathname.slice(BASE.length) || "/";
    router.push(routePath + destination.search + destination.hash);
  }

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
      return <Image {...props} src={node.attribs.src || ""} alt={node.attribs.alt || ""} width={1200} height={800} unoptimized />;
    }
  });

  return <div ref={root} onClick={handleInternalNavigation}>{content}</div>;
}

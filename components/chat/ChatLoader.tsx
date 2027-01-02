"use client";

import { type ComponentType, useEffect, useState } from "react";
import { chatCopy } from "@/content/chat";
import { basePath } from "@/lib/basePath";
import { useLanguage } from "@/lib/i18n";
import type { DemoChatProps } from "./DemoChat";

const theme: DemoChatProps["theme"] = {
  "--chat-main": "#1b3a5c",
  "--chat-on-main": "#ffffff",
  "--chat-paper": "#f4f6f8",
  "--chat-card": "#ffffff",
  "--chat-ink": "#1b3a5c",
  "--chat-line": "#7c8794",
  "--chat-font": "var(--font-public-sans), system-ui, sans-serif",
  "--chat-head-font": "var(--font-public-sans), system-ui, sans-serif",
  "--chat-radius": "4px",
};

/** The AI chat. It is fetched after the page has finished loading, so it never slows the
 *  first paint. The Worker that answers it holds the limits and the off switch. */
export function ChatLoader() {
  const { language } = useLanguage();
  const [Chat, setChat] = useState<ComponentType<DemoChatProps> | null>(null);

  useEffect(() => {
    let gone = false;
    const start = () => {
      void import("./DemoChat").then((module) => {
        if (!gone) setChat(() => module.DemoChat);
      });
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      gone = true;
      window.removeEventListener("load", start);
    };
  }, []);

  return Chat ? <Chat key={language} site="bellwood" base={basePath} theme={theme} {...chatCopy[language]} /> : null;
}

"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/config/site";

function useCopy() {
  const [done, setDone] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(site.email);
    setDone(true);
    setTimeout(() => setDone(false), 1500);
  };
  return { done, copy };
}

export default function CopyEmail() {
  const { done, copy } = useCopy();
  return (
    <button
      onClick={copy}
      className="inline-flex h-9 items-center gap-2 rounded-lg border border-line px-3.5 text-sm hover:bg-accent-soft transition-colors"
    >
      {done ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
      {done ? "Copied!" : "Copy email"}
    </button>
  );
}

export function CopyEmailIcon() {
  const { done, copy } = useCopy();
  return (
    <button onClick={copy} aria-label="Copy email" title={done ? "Copied!" : "Copy email"} className="text-muted hover:text-fg">
      {done ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
    </button>
  );
}

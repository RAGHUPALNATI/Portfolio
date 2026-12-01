"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/config/site";

export default function CopyEmail() {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(site.email);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
      className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-sm hover:bg-accent-soft transition-colors"
    >
      {done ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
      {done ? "Copied!" : "Copy email"}
    </button>
  );
}

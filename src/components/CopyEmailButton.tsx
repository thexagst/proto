"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "default" | "subtle";
}

export function CopyEmailButton({ email, variant = "default" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  const baseStyles =
    variant === "default"
      ? "inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-all hover:border-fuchsia-400/40 hover:bg-fuchsia-500/10 hover:text-white cursor-pointer"
      : "inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:text-fuchsia-300 cursor-pointer";

  return (
    <button type="button" onClick={handleCopy} className={baseStyles}>
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-teal-300" />
          <span className="text-teal-300">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>{variant === "default" ? "Copy Email" : email}</span>
        </>
      )}
    </button>
  );
}

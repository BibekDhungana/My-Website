"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const CopyButton = ({
  text,
  label,
  className = "",
}: {
  text: string;
  label: string;
  className?: string;
}) => {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  };

  const Icon = state === "copied" ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent ${className}`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      <span aria-live="polite">
        {state === "idle"
          ? label
          : state === "copied"
            ? "Copied"
            : "Copy failed"}
      </span>
    </button>
  );
};

export default CopyButton;

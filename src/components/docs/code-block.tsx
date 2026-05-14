import { ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CodeBlockProps {
  children: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({ children, language = "typescript", filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="my-5 rounded-xl border border-code-border bg-code-bg overflow-hidden shadow-lg shadow-black/20">
      <div className="flex items-center justify-between px-4 py-2 border-b border-code-border bg-background/40">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <span className="inline-block w-2 h-2 rounded-full bg-primary/70" />
          {filename ?? language}
        </div>
        <button
          onClick={copy}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
          aria-label="Copy code"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Nusxalandi" : "Nusxa olish"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[0.85rem] leading-6 text-foreground/90">
        <code>{children}</code>
      </pre>
    </div>
  );
}

export function Callout({
  children,
  variant = "info",
  title,
}: {
  children: ReactNode;
  variant?: "info" | "warning" | "success";
  title?: string;
}) {
  const styles = {
    info: "border-primary/30 bg-primary/5",
    warning: "border-amber-500/30 bg-amber-500/5",
    success: "border-emerald-500/30 bg-emerald-500/5",
  }[variant];

  const dot = {
    info: "bg-primary",
    warning: "bg-amber-400",
    success: "bg-emerald-400",
  }[variant];

  return (
    <div className={`my-5 rounded-xl border ${styles} px-5 py-4`}>
      {title && (
        <div className="flex items-center gap-2 mb-1.5">
          <span className={`w-2 h-2 rounded-full ${dot}`} />
          <p className="text-sm font-semibold text-foreground">{title}</p>
        </div>
      )}
      <div className="text-sm text-muted-foreground leading-6 [&_p]:m-0">{children}</div>
    </div>
  );
}

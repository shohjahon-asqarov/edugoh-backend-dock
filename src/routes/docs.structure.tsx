import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FolderTree } from "lucide-react";

export const Route = createFileRoute("/docs/structure")({
  head: () => ({
    meta: [
      { title: "Loyiha tuzilishi — Edugoh Docs" },
      { name: "description", content: "src/ papkasi va modullar tuzilishi." },
    ],
  }),
  component: Page,
});

const folders = [
  {
    name: "config/",
    desc: "Loyihaning barcha sozlamalari (Database, JWT, API kabi). Siz bu papkaga deyarli tegmaysiz.",
    color: "text-sky-400",
  },
  {
    name: "core/",
    desc: "Loyihaning yuragi! Barcha modullar uchun umumiy bo'lgan mantiqlar — Guards, Interceptors, Filters va asosiysi GenericService.",
    color: "text-primary",
    highlight: true,
  },
  {
    name: "modules/",
    desc: "Siz eng ko'p ishlaydigan papka. Loyihadagi har bir xizmat (Auth, Users, Courses, Payments) alohida modul sifatida shu yerda yoziladi.",
    color: "text-emerald-400",
    highlight: true,
  },
  {
    name: "shared/",
    desc: "Barcha modullar uchun umumiy bo'lgan DTO'lar (masalan: pagination-query.dto.ts).",
    color: "text-amber-400",
  },
];

function Page() {
  return (
    <article>
      <div className="flex items-center gap-2 text-xs text-primary font-medium mb-3">
        <FolderTree className="h-3.5 w-3.5" />
        Arxitektura
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-4">Loyiha tuzilishi</h1>
      <p className="text-lg text-muted-foreground leading-7 mb-8">
        Asosiy ishlaydigan papkamiz <code>src/</code>. Quyida har bir papkaning vazifasi keltirilgan.
      </p>

      <div className="not-prose space-y-3 my-8">
        {folders.map((f) => (
          <div
            key={f.name}
            className={`p-5 rounded-xl border bg-card/40 ${
              f.highlight ? "border-primary/30" : "border-border"
            }`}
          >
            <div className={`font-mono text-base font-semibold mb-1.5 ${f.color}`}>{f.name}</div>
            <p className="text-sm text-muted-foreground leading-6">{f.desc}</p>
          </div>
        ))}
      </div>

      <h2>ASCII xaritasi</h2>
      <pre className="not-prose mt-4 rounded-xl border border-code-border bg-code-bg p-5 text-sm font-mono text-foreground/85 overflow-x-auto">
{`src/
├── config/         ← sozlamalar (DB, JWT, API)
├── core/           ← Guards, Interceptors, GenericService
├── modules/        ← Auth, Users, Courses, Payments...
│   └── reviews/
│       ├── reviews.module.ts
│       ├── reviews.controller.ts
│       └── reviews.service.ts
└── shared/         ← umumiy DTO'lar`}
      </pre>

      <div className="not-prose mt-10 flex justify-end">
        <Link
          to="/docs/generic-service"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
        >
          Keyingi: GenericService <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

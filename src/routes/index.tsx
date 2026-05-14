import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  Layers,
  Shield,
  Users,
  Zap,
  Code2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Edugoh Backend — Dasturchilar uchun Qo'llanma" },
      {
        name: "description",
        content:
          "Production-ready NestJS arxitekturasi: GenericService, modular tuzilma va jamoaviy ish qoidalari bo'yicha to'liq qo'llanma.",
      },
      { property: "og:title", content: "Edugoh Backend Docs" },
      {
        property: "og:description",
        content: "Senior darajadagi NestJS qo'llanmasi — GenericService, modullar, soft delete va jamoaviy ish.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Nav */}
      <header className="relative z-10 border-b border-border/60 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              E
            </div>
            <span className="font-semibold tracking-tight">Edugoh Docs</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link
              to="/docs"
              className="text-sm text-muted-foreground hover:text-foreground px-3 py-2 transition-colors"
            >
              Qo'llanma
            </Link>
            <Link
              to="/docs/new-module"
              className="text-sm bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-1.5"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              Boshlash <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 text-xs text-muted-foreground mb-8 backdrop-blur-sm">
          <Sparkles className="h-3 w-3 text-primary" />
          Production-ready NestJS arxitekturasi
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.05]">
          Edugoh Backend
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--gradient-primary)" }}
          >
            Dasturchilar Qo'llanmasi
          </span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Senior darajadagi arxitektura asosida qurilgan loyihaga qanday qo'shilish, modul yozish va jamoaviy ishlash
          bo'yicha to'liq yo'riqnoma.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            to="/docs"
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            <BookOpen className="h-4 w-4" />
            Qo'llanmani o'qish
          </Link>
          <Link
            to="/docs/generic-service"
            className="border border-border bg-card/50 backdrop-blur px-6 py-3 rounded-lg font-medium hover:bg-card transition-colors flex items-center gap-2"
          >
            <Code2 className="h-4 w-4" />
            GenericService
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: Sparkles,
              title: "GenericService",
              desc: "Universal CRUD xizmati — 3 qator kodda barcha standart funksiyalar.",
              href: "/docs/generic-service",
            },
            {
              icon: Layers,
              title: "Modulli arxitektura",
              desc: "Har bir xizmat alohida modul. Yangi modul qo'shish — 5 qadam.",
              href: "/docs/new-module",
            },
            {
              icon: Shield,
              title: "Soft Delete",
              desc: "Hech narsa bazadan butunlay o'chmaydi. Tarix saqlanadi.",
              href: "/docs/soft-delete",
            },
            {
              icon: Zap,
              title: "Auto JWT Auth",
              desc: "SecretController orqali avtomatik autentifikatsiya.",
              href: "/docs/current-user",
            },
            {
              icon: Users,
              title: "Jamoa qoidalari",
              desc: "Branch, PR, code review — professional Git workflow.",
              href: "/docs/team-rules",
            },
            {
              icon: BookOpen,
              title: "Tushunarli qo'llanma",
              desc: "Misollar bilan bosqichma-bosqich tushuntirilgan.",
              href: "/docs",
            },
          ].map((f) => (
            <Link
              key={f.title}
              to={f.href}
              className="group p-6 rounded-xl border border-border bg-card/40 backdrop-blur-sm hover:bg-card hover:border-primary/40 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-1.5">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-border/60">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-xs text-muted-foreground">
          <span>© 2026 Edugoh Team</span>
          <span>Yaratilgan ❤️ bilan</span>
        </div>
      </footer>
    </div>
  );
}

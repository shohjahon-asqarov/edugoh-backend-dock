import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  FolderTree,
  Sparkles,
  PackagePlus,
  Trash2,
  UserCircle2,
  Users,
  Home,
  Github,
} from "lucide-react";

const sections = [
  {
    label: "Boshlash",
    items: [
      { title: "Kirish", url: "/docs", icon: BookOpen },
    ],
  },
  {
    label: "Arxitektura",
    items: [
      { title: "Loyiha tuzilishi", url: "/docs/structure", icon: FolderTree },
      { title: "GenericService", url: "/docs/generic-service", icon: Sparkles },
    ],
  },
  {
    label: "Amaliyot",
    items: [
      { title: "Yangi modul qo'shish", url: "/docs/new-module", icon: PackagePlus },
      { title: "Soft Delete", url: "/docs/soft-delete", icon: Trash2 },
      { title: "Current User", url: "/docs/current-user", icon: UserCircle2 },
    ],
  },
  {
    label: "Jamoa",
    items: [
      { title: "Ish qoidalari", url: "/docs/team-rules", icon: Users },
    ],
  },
];

export function DocsSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="h-full flex flex-col bg-sidebar text-sidebar-foreground">
      <div className="px-5 h-16 flex items-center border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2.5 group" onClick={onNavigate}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-primary-foreground"
            style={{ background: "var(--gradient-primary)" }}>
            E
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">Edugoh</div>
            <div className="text-[11px] text-muted-foreground">Backend Docs</div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors"
        >
          <Home className="h-4 w-4" />
          Bosh sahifa
        </Link>

        {sections.map((section) => (
          <div key={section.label}>
            <div className="px-3 mb-2 text-[11px] uppercase tracking-wider font-semibold text-muted-foreground/70">
              {section.label}
            </div>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const active = pathname === item.url;
                return (
                  <Link
                    key={item.url}
                    to={item.url}
                    onClick={onNavigate}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-all relative ${
                      active
                        ? "bg-sidebar-accent text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/60"
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r-full bg-primary" />
                    )}
                    <item.icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} />
                    {item.title}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-sidebar-border">
        <a
          href="#"
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <Github className="h-3.5 w-3.5" />
          GitHub repository
        </a>
        <p className="mt-2 text-[11px] text-muted-foreground/60">
          © 2026 Edugoh Team
        </p>
      </div>
    </aside>
  );
}

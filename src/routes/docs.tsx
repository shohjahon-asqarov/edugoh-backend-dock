import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { DocsSidebar } from "@/components/docs/sidebar";

export const Route = createFileRoute("/docs")({
  component: DocsLayout,
});

function DocsLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0 border-r border-border h-screen sticky top-0">
        <DocsSidebar />
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 border-r border-border">
            <DocsSidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <header className="lg:hidden h-14 border-b border-border flex items-center px-4 sticky top-0 bg-background/80 backdrop-blur-md z-40">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 -ml-2 hover:bg-muted rounded-md"
            aria-label="Menyu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <span className="ml-2 font-semibold text-sm">Edugoh Docs</span>
        </header>
        <main className="max-w-3xl mx-auto px-6 lg:px-12 py-10 lg:py-16 prose-docs">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

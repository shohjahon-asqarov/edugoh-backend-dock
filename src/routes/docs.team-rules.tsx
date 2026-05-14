import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Users, GitBranch, GitPullRequest, AlertTriangle } from "lucide-react";
import { Callout } from "@/components/docs/code-block";

export const Route = createFileRoute("/docs/team-rules")({
  head: () => ({
    meta: [
      { title: "Jamoaviy ish qoidalari — Edugoh Docs" },
      { name: "description", content: "Git workflow, branching, code review qoidalari." },
    ],
  }),
  component: Page,
});

const rules = [
  { icon: AlertTriangle, text: "Main branchda hech qachon ishlamang!", tone: "destructive" as const },
  {
    icon: GitBranch,
    text: "Har bir vazifa uchun yangi branch yarating: git checkout -b feature/task-nomi (Masalan: feature/review-module).",
  },
  { icon: GitBranch, text: "Kodni tugatgach commit qiling va GitHub'ga push qiling." },
  {
    icon: GitPullRequest,
    text: "Pull Request (PR) oching. Kodingizni Team Lead tekshirib (Code Review) so'ngra main branchga qo'shadi.",
  },
  {
    icon: GitBranch,
    text: "Har kuni kod yozishni boshlashdan oldin main branchga o'tib git pull origin main qiling.",
  },
  {
    icon: AlertTriangle,
    text: "schema.prisma ga o'zgartirish kiritmoqchi bo'lsangiz — avval jamoa bilan maslahatlashing. Bu fayl tez-tez konflikt beradi.",
    tone: "warning" as const,
  },
];

function Page() {
  return (
    <article>
      <div className="flex items-center gap-2 text-xs text-primary font-medium mb-3">
        <Users className="h-3.5 w-3.5" />
        Jamoa
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-4">Jamoaviy Ishlash Qoidalari</h1>
      <p className="text-lg text-muted-foreground leading-7 mb-8">
        Jamoa bo'lib ishlayotganingizda quyidagi tartibga <strong className="text-foreground">qat'iy amal qiling</strong>.
      </p>

      <div className="not-prose space-y-3 my-8">
        {rules.map((r, i) => {
          const toneStyle =
            r.tone === "destructive"
              ? "border-destructive/30 bg-destructive/5"
              : r.tone === "warning"
              ? "border-amber-500/30 bg-amber-500/5"
              : "border-border bg-card/40";
          const iconColor =
            r.tone === "destructive"
              ? "text-destructive"
              : r.tone === "warning"
              ? "text-amber-400"
              : "text-primary";
          return (
            <div key={i} className={`flex gap-4 p-4 rounded-xl border ${toneStyle}`}>
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-background/50 border border-border flex items-center justify-center font-mono text-xs">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="flex-1 flex items-start gap-3">
                <r.icon className={`h-4 w-4 mt-0.5 flex-shrink-0 ${iconColor}`} />
                <p className="text-sm text-foreground/90 leading-6">{r.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      <Callout variant="success" title="Omad! 🎯">
        Savollar bo'lsa chatda yoki jamoaviy guruhda so'rashdan tortinmang. Qanchalik ko'p xato qilsangiz, shuncha
        tez o'rganasiz!
      </Callout>

      <div className="not-prose mt-10 flex justify-between">
        <Link
          to="/docs/current-user"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowRight className="h-4 w-4 rotate-180" /> Oldingi
        </Link>
        <Link
          to="/docs"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
        >
          Boshiga qaytish <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Callout } from "@/components/docs/code-block";
import { ArrowRight, Rocket } from "lucide-react";

export const Route = createFileRoute("/docs/")({
  head: () => ({
    meta: [
      { title: "Kirish — Edugoh Backend Docs" },
      { name: "description", content: "Edugoh backend qo'llanmasiga xush kelibsiz." },
    ],
  }),
  component: Intro,
});

function Intro() {
  return (
    <article>
      <div className="flex items-center gap-2 text-xs text-primary font-medium mb-3">
        <Rocket className="h-3.5 w-3.5" />
        Boshlash
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-4">
        Edugoh Backend — Dasturchilar uchun Qo'llanma
      </h1>
      <p className="text-lg text-muted-foreground leading-7 mb-8">
        Assalomu alaykum! Agar siz ushbu sahifani o'qiyotgan bo'lsangiz, demak siz <strong className="text-foreground">Edugoh</strong> jamoasiga
        qo'shildingiz va amaliyotni boshladingiz. Tabriklaymiz! 🎉
      </p>

      <Callout variant="info" title="Bu loyiha haqida">
        Ushbu loyiha shunchaki o'quv loyihasi emas, balki <strong>haqiqiy Senior darajasidagi
        (Production-ready)</strong> arxitektura asosida qurilgan. Boshida kodlar biroz murakkabdek
        tuyulishi mumkin, lekin ushbu qo'llanmani o'qib chiqqach, hammasi qanchalik oson va qulay
        ekanligini tushunib yetasiz.
      </Callout>

      <h2>Qo'llanma bo'limlari</h2>
      <p>Quyidagi tartibda o'qib chiqishni tavsiya qilamiz:</p>

      <div className="not-prose grid gap-2 my-6">
        {[
          { num: "01", title: "Loyiha tuzilishi", url: "/docs/structure" },
          { num: "02", title: "GenericService — loyiha yuragi", url: "/docs/generic-service" },
          { num: "03", title: "Yangi modul qo'shish", url: "/docs/new-module" },
          { num: "04", title: "Soft Delete logikasi", url: "/docs/soft-delete" },
          { num: "05", title: "Current User dekoratori", url: "/docs/current-user" },
          { num: "06", title: "Jamoaviy ish qoidalari", url: "/docs/team-rules" },
        ].map((item) => (
          <Link
            key={item.url}
            to={item.url}
            className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card/40 hover:bg-card hover:border-primary/40 transition-all group"
          >
            <span className="font-mono text-xs text-muted-foreground">{item.num}</span>
            <span className="flex-1 font-medium text-foreground">{item.title}</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
          </Link>
        ))}
      </div>

      <Callout variant="success" title="Maslahat">
        Qanchalik ko'p xato qilsangiz, shuncha tez o'rganasiz! Savollar bo'lsa jamoaviy guruhda so'rashdan
        tortinmang. 🎯
      </Callout>
    </article>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Trash2 } from "lucide-react";
import { Callout } from "@/components/docs/code-block";

export const Route = createFileRoute("/docs/soft-delete")({
  head: () => ({
    meta: [
      { title: "Soft Delete — Edugoh Docs" },
      { name: "description", content: "Loyihada o'chirish logikasi qanday ishlaydi." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <article>
      <div className="flex items-center gap-2 text-xs text-primary font-medium mb-3">
        <Trash2 className="h-3.5 w-3.5" />
        Amaliyot
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-4">Soft Delete (O'chirish logikasi)</h1>

      <Callout variant="warning" title="Muhim qoida">
        Loyihada <strong>hech narsa bazadan butunlay o'chirib tashlanmaydi!</strong> (Tarixni saqlab qolish
        uchun.)
      </Callout>

      <h2>Qanday ishlatish kerak</h2>
      <p>
        Agar ma'lumotni o'chirmoqchi bo'lsangiz <code>this.service.delete()</code> emas,{" "}
        <code>this.service.softDelete(id)</code> dan foydalaning.
      </p>

      <div className="not-prose grid md:grid-cols-2 gap-4 my-6">
        <div className="p-5 rounded-xl border border-destructive/30 bg-destructive/5">
          <div className="text-xs font-mono text-destructive mb-2">❌ NOTO'G'RI</div>
          <code className="text-sm font-mono text-foreground">
            this.service.delete(id)
          </code>
          <p className="text-xs text-muted-foreground mt-3">
            Ma'lumot bazadan butunlay yo'qoladi.
          </p>
        </div>
        <div className="p-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
          <div className="text-xs font-mono text-emerald-400 mb-2">✓ TO'G'RI</div>
          <code className="text-sm font-mono text-foreground">
            this.service.softDelete(id)
          </code>
          <p className="text-xs text-muted-foreground mt-3">
            Faqat <code className="text-[0.85em]">is_deleted = true</code> qilib qo'yadi.
          </p>
        </div>
      </div>

      <h2>Avtomatik filtrlash</h2>
      <p>
        Siz <code>findAll()</code> qilsangiz, avtomatik ravishda <code>is_deleted: false</code> bo'lgan, ya'ni
        faqatgina o'chirilmagan ma'lumotlar qaytib keladi. Buni <code>GenericService</code> siz uchun o'zi hal
        qilib beradi.
      </p>

      <Callout variant="info" title="Qisqacha">
        Sizga faqat <code>softDelete(id)</code> chaqirish kifoya — qolganini arxitektura hal qiladi.
      </Callout>

      <div className="not-prose mt-10 flex justify-between">
        <Link
          to="/docs/new-module"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowRight className="h-4 w-4 rotate-180" /> Oldingi
        </Link>
        <Link
          to="/docs/current-user"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
        >
          Keyingi: Current User <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

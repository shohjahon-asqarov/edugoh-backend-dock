import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { CodeBlock, Callout } from "@/components/docs/code-block";

export const Route = createFileRoute("/docs/generic-service")({
  head: () => ({
    meta: [
      { title: "GenericService — Edugoh Docs" },
      {
        name: "description",
        content: "Universal CRUD xizmati — 3 qator kodda barcha standart funksiyalar.",
      },
    ],
  }),
  component: Page,
});

const code = `import { Injectable } from '@nestjs/common';
import { Course } from '@prisma/client';
import { PrismaService } from '../../core/prisma.service';
import { GenericService } from '../../core/services/generic-service';

@Injectable()
export class CoursesService extends GenericService<Course> {
  constructor(prisma: PrismaService) {
    // 1-qadam: GenericService'ga Jadval (Course) va uning nomini ('course') berasiz
    super(prisma, 'course');
  }

  // Bo'ldi! CRUD avtomatik tayyor.
  // Yangi logika kerak bo'lsagina shu yerda yangi metod yozasiz.
}`;

function Page() {
  return (
    <article>
      <div className="flex items-center gap-2 text-xs text-primary font-medium mb-3">
        <Sparkles className="h-3.5 w-3.5" />
        Loyiha yuragi
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-4">GenericService — Loyiha "Sir"i</h1>
      <p className="text-lg text-muted-foreground leading-7 mb-8">
        Odatda har bir yangi modul ochganda CRUD funksiyalarini boshidan yoza boshlaysiz.{" "}
        <strong className="text-foreground">Lekin bu loyihada unday qilmaysiz!</strong>
      </p>

      <h2>Tayyor metodlar</h2>
      <p>
        Loyiha arxitekturasida <code>GenericService</code> (Universal Xizmat) yaratilgan. U siz uchun
        barcha asosiy ishlarni qilib beradi:
      </p>
      <ul>
        <li>
          <code>findAll()</code> — Barchasini olish
        </li>
        <li>
          <code>findPaginated()</code> — Qidiruv va Pagination bilan olish
        </li>
        <li>
          <code>findById()</code> — ID bo'yicha bittasini olish
        </li>
        <li>
          <code>create()</code>, <code>update()</code>, <code>softDelete()</code> — Qo'shish, o'zgartirish va o'chirish
        </li>
      </ul>

      <h2>Misol: CoursesService</h2>
      <p>
        Quyida <code>CoursesService</code> qanday yozilganini ko'ring:
      </p>

      <CodeBlock filename="courses.service.ts">{code}</CodeBlock>

      <Callout variant="success" title="Natija">
        Shu 3 qator kod orqali siz barcha standart CRUD funksiyalariga ega bo'ldingiz! Ajoyib, to'g'rimi?
      </Callout>

      <div className="not-prose mt-10 flex justify-between">
        <Link
          to="/docs/structure"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowRight className="h-4 w-4 rotate-180" /> Oldingi
        </Link>
        <Link
          to="/docs/new-module"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
        >
          Keyingi: Yangi modul <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, PackagePlus } from "lucide-react";
import { CodeBlock, Callout } from "@/components/docs/code-block";

export const Route = createFileRoute("/docs/new-module")({
  head: () => ({
    meta: [
      { title: "Yangi modul qo'shish — Edugoh Docs" },
      { name: "description", content: "Yangi modulni 5 qadamda qo'shish bo'yicha qo'llanma." },
    ],
  }),
  component: Page,
});

const prismaCode = `model Review {
  id          String   @id @default(uuid())
  text        String
  rating      Int
  course_id   String
  // Audit fieldlar (Majburiy)
  created_at  DateTime @default(now())
  is_deleted  Boolean  @default(false)
  // qolganlari...
}`;

const serviceCode = `@Injectable()
export class ReviewsService extends GenericService<Review> {
  constructor(prisma: PrismaService) {
    super(prisma, 'review'); // Prisma jadval nomi (kichik harfda)
  }
}`;

const controllerCode = `@ApiTags('Reviews')
@Controller('reviews')
export class ReviewsController extends SecretController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.reviewsService.findPaginated({
      pagination: { page: query.page, limit: query.limit },
      search: { searchKeys: ['text'], searchValue: query.search },
    });
  }

  @Post()
  create(@Body() dto: CreateReviewDto) {
    // "as any" — Prisma casting muammosini chetlab o'tish uchun
    return this.reviewsService.create(dto as any);
  }
}`;

const steps = [
  {
    n: 1,
    title: "Prisma Schema'ni yangilash",
    body: (
      <>
        <p>
          <code>prisma/schema.prisma</code> fayliga kirib, yangi modelni qo'shasiz (Audit fieldlar bilan
          birga):
        </p>
        <CodeBlock filename="schema.prisma" language="prisma">
          {prismaCode}
        </CodeBlock>
        <p>
          Keyin terminalda: <code>npm run prisma:generate</code> va <code>npm run prisma:migrate</code> qilasiz.
        </p>
      </>
    ),
  },
  {
    n: 2,
    title: "Modul yaratish",
    body: (
      <>
        <p>
          <code>src/modules/</code> papkasida <code>reviews</code> nomli papka ochasiz. Ichida 3 ta fayl
          bo'ladi:
        </p>
        <ul>
          <li>
            <code>reviews.module.ts</code>
          </li>
          <li>
            <code>reviews.controller.ts</code>
          </li>
          <li>
            <code>reviews.service.ts</code>
          </li>
        </ul>
      </>
    ),
  },
  {
    n: 3,
    title: "Service yozish (eng osoni)",
    body: (
      <>
        <p>
          Xuddi yuqoridagidek <code>GenericService</code>dan meros (extends) olasiz:
        </p>
        <CodeBlock filename="reviews.service.ts">{serviceCode}</CodeBlock>
      </>
    ),
  },
  {
    n: 4,
    title: "Controller yozish",
    body: (
      <>
        <p>
          Controllerda serviceni chaqirib ishlataverasiz. DTO orqali body validatsiya qilinadi. E'tibor bering,
          barcha Controllerlar <code>SecretController</code>dan extends oladi (avtomat JWT Auth ishga tushadi).
        </p>
        <CodeBlock filename="reviews.controller.ts">{controllerCode}</CodeBlock>
      </>
    ),
  },
  {
    n: 5,
    title: "Modulni ulash",
    body: (
      <p>
        <code>reviews.module.ts</code> ni yaratib, uni <code>src/modules/base.module.ts</code> ga import qilib
        qo'yish esdan chiqmasin!
      </p>
    ),
  },
];

function Page() {
  return (
    <article>
      <div className="flex items-center gap-2 text-xs text-primary font-medium mb-3">
        <PackagePlus className="h-3.5 w-3.5" />
        Amaliyot
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-4">
        Yangi modul qanday qo'shiladi?
      </h1>
      <p className="text-lg text-muted-foreground leading-7 mb-8">
        Tasavvur qiling, sizga jamoa sardori <strong className="text-foreground">"Sharhlar (Reviews)"</strong>{" "}
        modulini yozishni topshirdi. 5 qadamda hal qilamiz.
      </p>

      <div className="not-prose space-y-8 my-8">
        {steps.map((s) => (
          <div key={s.n} className="relative pl-14">
            <div className="absolute left-0 top-0 w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm border border-primary/30 bg-primary/10 text-primary">
              {s.n}
            </div>
            <h3 className="text-xl font-semibold tracking-tight mb-3 text-foreground">
              {s.title}
            </h3>
            <div className="prose-docs">{s.body}</div>
          </div>
        ))}
      </div>

      <Callout variant="warning" title="Eslatma">
        Har bir Audit field (created_at, is_deleted, va h.k.) <strong>majburiy</strong>. Bularsiz GenericService
        to'g'ri ishlamaydi.
      </Callout>

      <div className="not-prose mt-10 flex justify-between">
        <Link
          to="/docs/generic-service"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowRight className="h-4 w-4 rotate-180" /> Oldingi
        </Link>
        <Link
          to="/docs/soft-delete"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
        >
          Keyingi: Soft Delete <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

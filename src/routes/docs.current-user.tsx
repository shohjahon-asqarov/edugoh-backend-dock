import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, UserCircle2 } from "lucide-react";
import { CodeBlock, Callout } from "@/components/docs/code-block";

export const Route = createFileRoute("/docs/current-user")({
  head: () => ({
    meta: [
      { title: "Current User — Edugoh Docs" },
      { name: "description", content: "@CurrentUser() dekoratoridan foydalanish." },
    ],
  }),
  component: Page,
});

const code = `import { CurrentUser } from '../../core/decorators/current-user.decorator';

@Post('my-courses')
buyCourse(@CurrentUser() user: any, @Body() dto: BuyDto) {
  const user_id = user.userId; // JWT dan kelayotgan user id
  return this.service.buy(user_id, dto.course_id);
}`;

function Page() {
  return (
    <article>
      <div className="flex items-center gap-2 text-xs text-primary font-medium mb-3">
        <UserCircle2 className="h-3.5 w-3.5" />
        Amaliyot
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-4">
        Foydalanuvchini olish (Current User)
      </h1>
      <p className="text-lg text-muted-foreground leading-7 mb-8">
        Agar kim so'rov (request) yuborayotganini bilmoqchi bo'lsangiz — masalan, uning ID sini olish — tayyor{" "}
        <code>@CurrentUser()</code> dekoratoridan foydalaning.
      </p>

      <h2>Misol</h2>
      <CodeBlock filename="courses.controller.ts">{code}</CodeBlock>

      <Callout variant="info" title="Qanday ishlaydi?">
        <code>SecretController</code> dan extends olgan har qanday Controllerda JWT Auth avtomat ishlaydi.{" "}
        <code>@CurrentUser()</code> token ichidagi ma'lumotni qaytaradi — uning <code>userId</code> maydonidan
        foydalanuvchi ID sini olasiz.
      </Callout>

      <h2>Qaysi maydonlar mavjud</h2>
      <ul>
        <li>
          <code>user.userId</code> — foydalanuvchining UUID si
        </li>
        <li>
          <code>user.email</code> — email manzili
        </li>
        <li>
          <code>user.role</code> — roli (admin, user, va h.k.)
        </li>
      </ul>

      <div className="not-prose mt-10 flex justify-between">
        <Link
          to="/docs/soft-delete"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowRight className="h-4 w-4 rotate-180" /> Oldingi
        </Link>
        <Link
          to="/docs/team-rules"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
        >
          Keyingi: Jamoa qoidalari <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

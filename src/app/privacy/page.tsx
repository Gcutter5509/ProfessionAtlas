import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Политика конфиденциальности — Атлас профессий",
  description:
    "Политика конфиденциальности сайта profatlas.me: обработка данных, файлы cookie и использование Google AdSense.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">Политика конфиденциальности</h1>
        <p className="mt-2 text-sm text-muted">
          Настоящая политика описывает, какие данные используются при работе с сайтом «Атлас профессий» (profatlas.me).
        </p>
      </header>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 text-sm text-muted sm:p-6">
        <h2 className="text-base font-semibold text-foreground">1. Персональные данные</h2>
        <p>
          Сайт не требует регистрации и не собирает ваши имя, электронную почту, номер телефона или другие персональные
          данные. Выбранный город, формат работы и результаты профориентационного теста обрабатываются непосредственно в
          вашем браузере.
        </p>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 text-sm text-muted sm:p-6">
        <h2 className="text-base font-semibold text-foreground">2. Реклама Google AdSense и файлы cookie</h2>
        <p>
          На сайте могут отображаться рекламные объявления сервиса Google AdSense. Сторонние поставщики, включая Google,
          используют файлы cookie для показа объявлений на основе ваших предыдущих посещений этого и других сайтов в
          интернете.
        </p>
        <p>
          Использование рекламных файлов cookie позволяет Google и его партнёрам показывать более релевантную рекламу. Вы
          можете отключить персонализированную рекламу в{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline hover:opacity-80"
          >
            Настройках рекламных предпочтений Google
          </a>
          , а также ознакомиться с{" "}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline hover:opacity-80"
          >
            политикой Google в отношении рекламы
          </a>
          .
        </p>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 text-sm text-muted sm:p-6">
        <h2 className="text-base font-semibold text-foreground">3. Внешние ссылки и сервисы</h2>
        <p>
          Сайт может содержать ссылки на внешние ресурсы (например, сервисы поиска работы, сайты учебных заведений или
          Telegram). Мы не контролируем политику конфиденциальности сторонних сайтов и рекомендуем знакомиться с ней
          отдельно.
        </p>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 text-sm text-muted sm:p-6">
        <h2 className="text-base font-semibold text-foreground">4. Контакты</h2>
        <p>
          По любым вопросам, связанным с работой сайта или этой политикой, вы можете связаться с автором проекта в
          Telegram:{" "}
          <a
            href="https://t.me/dvmb_luck"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline hover:opacity-80"
          >
            @dvmb_luck
          </a>{" "}
          или на странице{" "}
          <Link href="/about" className="text-accent underline hover:opacity-80">
            «О нас и контакты»
          </Link>
          .
        </p>
      </section>
    </div>
  );
}

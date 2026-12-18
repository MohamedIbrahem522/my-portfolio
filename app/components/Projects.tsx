import React from "react";
import type { Lang } from "../page";
import { projectData } from "../data/projects";

const blurbs = {
  en: [
    "A live Arabic (RTL) store built for a client: REST API, admin dashboard and product image uploads.",
    "Bilingual computer-parts storefront with 83 products, Arabic RTL and an English switch. Demo only, no real orders.",
    "Graduation project: object detection in the browser with YOLOv8, from a photo or the camera, labels in Arabic or English.",
    "REST API for a store: JWT and Google sign-in, orders and reviews. The demo runs on sample data kept in memory.",
    "Arabic RTL movie browser on the TMDB API: trending, film pages, search and a watchlist. Browsing only, no playback.",
    "Arabic-first bookshop: 26 books with filters, a cart in the browser, light and dark theme. Static front end.",
  ],
  ar: [
    "متجر عربي شغال لعميل: واجهة خلفية ولوحة تحكم للأدمن ورفع صور للمنتجات.",
    "واجهة متجر أجهزة كمبيوتر بالعربي والإنجليزي فيها 83 منتج. للعرض فقط، من غير طلبات حقيقية.",
    "مشروع التخرج: كشف أجسام بـ YOLOv8 جوه المتصفح من صورة أو كاميرا، بأسماء عربي أو إنجليزي.",
    "واجهة برمجية لمتجر إلكتروني: دخول بـ JWT وجوجل، وطلبات وتقييمات. النسخة التجريبية على بيانات في الذاكرة.",
    "متصفح أفلام عربي من اليمين لليسار على TMDB: الأكثر رواجًا وصفحة فيلم وبحث وقائمة مشاهدة. استعراض فقط.",
    "مكتبة بالعربي أولًا: 26 كتابًا بفلاتر، وسلة في المتصفح، ووضع فاتح وليلي. واجهة فقط.",
  ],
};

const heading = { en: "Projects", ar: "المشاريع" };
const demoLabel = { en: "Demo", ar: "النسخة التجريبية" };
const codeLabel = { en: "GitHub", ar: "جيت هاب" };

const Projects = ({ lang }: { lang: Lang }) => {
  const list = projectData[lang].projects;
  return (
    <section id="Projects" className="mx-auto max-w-5xl px-5 py-14 md:py-20 border-t border-line">
      <h2 className="text-2xl md:text-3xl font-bold mb-10">{heading[lang]}</h2>
      <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {list.map((p, i) => {
          const shot = ("shots" in p && p.shots ? p.shots[0] : undefined) as { src: string } | undefined;
          const live = "live" in p ? (p.live as string) : undefined;
          const extra = "extra" in p ? (p.extra as { label: string; href: string }) : undefined;
          return (
            <li key={p.title}>
              {shot && (
                <img
                  src={shot.src}
                  alt={lang === "ar" ? `لقطة شاشة من مشروع ${p.title}` : `Screenshot of ${p.title}`}
                  width={1400}
                  height={775}
                  loading={i < 2 ? "eager" : "lazy"}
                  className="w-full aspect-[1400/775] rounded-lg border border-line object-cover bg-white"
                />
              )}
              <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
              <p className="mt-1.5 text-muted">{blurbs[lang][i]}</p>
              <p className="mt-2 text-sm text-muted" dir="ltr" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
                {p.tech.join(" · ")}
              </p>
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
                {live && (
                  <a href={live} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4 hover:text-accent-ink">
                    {demoLabel[lang]}
                  </a>
                )}
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4 hover:text-accent-ink">
                  {codeLabel[lang]}
                </a>
                {extra && (
                  <a href={extra.href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4 hover:text-accent-ink">
                    {extra.label}
                  </a>
                )}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Projects;

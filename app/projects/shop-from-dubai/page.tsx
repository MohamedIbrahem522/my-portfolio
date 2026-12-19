"use client";

import React, { useState } from "react";
import Link from "next/link";

const SHOTS = [
  { src: "/imges/cover-sfd.webp", en: "Storefront home page, Arabic RTL layout", ar: "الصفحة الرئيسية للمتجر، تصميم عربي من اليمين لليسار" },
  { src: "/imges/shop-from-dubai-02-categories.webp", en: "Category browsing with filters and product grid", ar: "تصفح الأقسام مع الفلاتر وشبكة المنتجات" },
  { src: "/imges/shop-from-dubai-03-product.webp", en: "Product detail with price, gallery and WhatsApp purchase", ar: "صفحة المنتج: السعر والمعرض والشراء عبر واتساب" },
  { src: "/imges/shop-from-dubai-04-contact.webp", en: "Order and contact: WhatsApp checkout and message form", ar: "الطلب والتواصل: إتمام الطلب عبر واتساب ونموذج رسالة" },
];

const LINKS = {
  live: "https://shop-from-dubai-frontend.pages.dev/",
  frontend: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Frontend",
  backend: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Backend",
};

const copy = {
  en: {
    back: "Back to projects",
    category: "Freelance Client Project",
    title: "Shop From Dubai",
    tagline: "An Arabic-first online store built for a Dubai-based client, from the first product page to the admin dashboard that runs it.",
    facts: [
      { k: "Role", v: "Full-stack, solo build" },
      { k: "Front end", v: "HTML, CSS, JavaScript, no framework" },
      { k: "Back end", v: "Node.js, Express 5, MongoDB Atlas" },
      { k: "Hosting", v: "Cloudflare Pages and Railway" },
    ],
    visit: "Visit the store",
    frontendRepo: "Front-end repo",
    backendRepo: "Back-end repo",
    galleryTitle: "Inside the store",
    doesTitle: "What it does",
    does: [
      "A catalogue with search, and a shareable page for every product at /p/<slug>, each one with its own link preview when shared.",
      "Product pages with price, an image gallery and a direct WhatsApp purchase path, which is how the client actually takes orders.",
      "An admin dashboard behind a JWT login, with product and category management and customer reviews.",
      "Images go to Cloudinary, catalogue data is cached in the browser, and photos are served as WebP.",
    ],
    stackTitle: "Under the hood",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express 5", "MongoDB Atlas", "Mongoose", "JWT", "bcryptjs", "Cloudinary", "Multer", "Helmet", "Cloudflare Pages", "Railway"],
  },
  ar: {
    back: "رجوع للمشاريع",
    category: "مشروع لعميل — فريلانس",
    title: "شوب من دبي",
    tagline: "متجر إلكتروني عربي بالكامل، بنيته لعميل في دبي: من صفحة المنتج الأولى إلى لوحة التحكم التي تدير المتجر.",
    facts: [
      { k: "دوري", v: "فل ستاك، بناء كامل بمفردي" },
      { k: "الواجهة", v: "HTML وCSS وJavaScript بدون فريمورك" },
      { k: "السيرفر", v: "Node.js وExpress 5 وMongoDB Atlas" },
      { k: "الاستضافة", v: "Cloudflare Pages وRailway" },
    ],
    visit: "زيارة المتجر",
    frontendRepo: "ريبو الواجهة",
    backendRepo: "ريبو السيرفر",
    galleryTitle: "من داخل المتجر",
    doesTitle: "ماذا يفعل",
    does: [
      "كتالوج مع بحث، وصفحة قابلة للمشاركة لكل منتج على المسار /p/<slug>، وكل صفحة لها معاينة رابط خاصة بها عند مشاركتها.",
      "صفحات منتجات بالسعر ومعرض صور وطريق شراء مباشر عبر واتساب، وهو الطريقة التي يستقبل بها العميل الطلبات فعلاً.",
      "لوحة تحكم محمية بتسجيل دخول JWT، مع إدارة المنتجات والأقسام ومراجعات العملاء.",
      "الصور ترفع إلى Cloudinary، وبيانات الكتالوج تخزن في المتصفح، والصور تقدم بصيغة WebP.",
    ],
    stackTitle: "تحت الغطاء",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express 5", "MongoDB Atlas", "Mongoose", "JWT", "bcryptjs", "Cloudinary", "Multer", "Helmet", "Cloudflare Pages", "Railway"],
  },
};

export default function ShopFromDubaiPage() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const isAr = lang === "ar";
  const t = copy[lang];

  return (
    <main dir={isAr ? "rtl" : "ltr"} className="min-h-screen bg-[#020202] text-white">
      <div className="max-w-5xl mx-auto px-5 md:px-8 py-10 md:py-16">
        <div className="flex items-center justify-between gap-4 mb-10">
          <Link href="/" className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 hover:text-cyan-200 transition-colors">
            {isAr ? "→ " : "← "}{t.back}
          </Link>
          <button onClick={() => setLang(isAr ? "en" : "ar")} className="px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-bold uppercase tracking-widest hover:bg-cyan-500/20 transition-colors">
            {isAr ? "EN" : "AR"}
          </button>
        </div>

        <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
          </span>
          <span className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.25em]">{t.category}</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-5">{t.title}</h1>
        <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-[60ch] mb-10">{t.tagline}</p>

        <div className="flex flex-wrap gap-3 mb-12">
          <a href={LINKS.live} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-cyan-500 text-black text-sm font-bold hover:bg-cyan-400 transition-colors">{t.visit}</a>
          <a href={LINKS.frontend} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full border border-cyan-500/40 text-cyan-300 text-sm font-bold hover:bg-cyan-500/10 transition-colors">{t.frontendRepo}</a>
          <a href={LINKS.backend} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full border border-cyan-500/40 text-cyan-300 text-sm font-bold hover:bg-cyan-500/10 transition-colors">{t.backendRepo}</a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-16">
          {t.facts.map((f, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400/80 mb-2">{f.k}</div>
              <div className="text-sm text-white/80 leading-snug">{f.v}</div>
            </div>
          ))}
        </div>

        <h2 className="text-xl md:text-2xl font-bold mb-6">{t.galleryTitle}</h2>
        <div className="flex flex-col gap-6 md:gap-8 mb-16">
          {SHOTS.map((s, i) => (
            <figure key={i} className="rounded-2xl overflow-hidden border border-cyan-500/20 bg-black/40">
              <img src={s.src} alt={lang === "ar" ? s.ar : s.en} loading="lazy" className="block w-full h-auto" />
              <figcaption className="px-4 py-3 text-xs text-white/55 border-t border-white/10">{lang === "ar" ? s.ar : s.en}</figcaption>
            </figure>
          ))}
        </div>

        <h2 className="text-xl md:text-2xl font-bold mb-5">{t.doesTitle}</h2>
        <ul className="flex flex-col gap-3 mb-16">
          {t.does.map((d, i) => (
            <li key={i} className="flex gap-3 text-white/70 text-sm md:text-base leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
              <span>{d}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-xl md:text-2xl font-bold mb-5">{t.stackTitle}</h2>
        <div className="flex flex-wrap gap-2 mb-16">
          {t.stack.map((s, i) => (
            <span key={i} className="px-3 py-1.5 rounded-lg border border-cyan-500/25 bg-cyan-500/5 text-cyan-200/90 text-xs font-semibold">{s}</span>
          ))}
        </div>

        <Link href="/" className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 hover:text-cyan-200 transition-colors">
          {isAr ? "→ " : "← "}{t.back}
        </Link>
      </div>
    </main>
  );
}

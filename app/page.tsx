"use client";

import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export type Lang = "ar" | "en";

export const links = {
  github: "https://github.com/MohamedIbrahem522",
  linkedin: "https://www.linkedin.com/in/mohamed-ibrahem-eg",
  shop: "https://shop-from-dubai-frontend.pages.dev/",
  email: "moibrahem522@gmail.com",
  phone: "+201228989799",
  cv: "/CV.pdf",
};

export const content = {
  en: {
    nav: [
      { name: "Projects", id: "Projects" },
      { name: "Stack", id: "Skills" },
      { name: "Experience", id: "Experience" },
      { name: "Contact", id: "Contact" },
    ],
    switchTo: "العربية",
    hero: {
      name: "Mohamed Ibrahem",
      role: "Backend / Full-Stack Developer",
      line: "I build and run REST APIs with Node.js and MongoDB, and the front ends that use them. Shop From Dubai, a live Arabic store for a client, runs on my backend.",
      stack: "Node.js · Express · MongoDB · React · Next.js",
      photoAlt: "Portrait of Mohamed Ibrahem",
      primary: "See Shop From Dubai live",
      github: "GitHub",
      cv: "Download CV",
    },
    footer: "Mohamed Ibrahem. Zagazig, Egypt.",
    top: "Back to top",
  },
  ar: {
    nav: [
      { name: "المشاريع", id: "Projects" },
      { name: "المهارات", id: "Skills" },
      { name: "الخبرة", id: "Experience" },
      { name: "تواصل", id: "Contact" },
    ],
    switchTo: "English",
    hero: {
      name: "محمد إبراهيم",
      role: "مطور باك إند وفل ستاك",
      line: "بأبني وأشغّل خدمات خلفية وواجهات ويب كاملة، من قاعدة البيانات لحد النشر. عندي متجر عربي شغال لعميل على الباك إند بتاعي.",
      stack: "Node.js · Express · MongoDB · React · Next.js",
      photoAlt: "صورة محمد إبراهيم",
      primary: "شوف Shop From Dubai شغال",
      github: "جيت هاب",
      cv: "تحميل السيرة الذاتية",
    },
    footer: "محمد إبراهيم. الزقازيق، مصر.",
    top: "للأعلى",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("ar");
  const t = content[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    <div lang={lang} dir={dir} className="min-h-screen">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main>
        <Hero lang={lang} t={t} />
        <Projects lang={lang} />
        <Skills lang={lang} />
        <Experience lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto max-w-5xl px-5 py-8 flex items-center justify-between gap-4 text-sm text-muted">
          <span>© 2026 {t.footer}</span>
          <a href="#Home" className="text-accent hover:underline underline-offset-4">{t.top}</a>
        </div>
      </footer>
    </div>
  );
}

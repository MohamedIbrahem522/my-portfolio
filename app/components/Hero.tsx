import React from "react";
import type { Lang } from "../page";
import { links } from "../page";

type HeroT = { hero: { name: string; role: string; line: string; photoAlt: string; stack: string; primary: string; github: string; cv: string } };

const Hero = ({ lang, t }: { lang: Lang; t: HeroT }) => {
  const h = t.hero;
  return (
    <section id="Home" className="mx-auto max-w-5xl px-5 pt-12 pb-14 md:pt-20 md:pb-20">
      <div className="flex flex-col-reverse md:flex-row md:items-center gap-8 md:gap-14">
        <div className="flex-1">
          <p className="text-sm font-semibold text-accent mb-3">{h.role}</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-[1.15] text-balance">{h.name}</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">{h.line}</p>
          <p className="mt-3 text-sm text-muted" dir="ltr" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
            {h.stack}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={links.shop}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-ink"
            >
              {h.primary}
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md border border-line px-5 py-3 text-sm font-semibold hover:border-ink"
            >
              {h.github}
            </a>
            <a href={links.cv} className="inline-flex items-center px-2 py-3 text-sm font-semibold text-accent underline underline-offset-4">
              {h.cv}
            </a>
          </div>
        </div>
        <img
          src="/imges/portrait-2026.jpg"
          alt={h.photoAlt}
          width={400}
          height={400}
          className="h-32 w-32 md:h-52 md:w-52 rounded-2xl border border-line object-cover object-top bg-white"
        />
      </div>
    </section>
  );
};

export default Hero;

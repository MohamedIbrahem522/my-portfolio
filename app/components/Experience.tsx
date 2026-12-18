import React from "react";
import type { Lang } from "../page";
import { experienceData } from "../data/experience";

const heading = { en: "Experience & Education", ar: "الخبرة والتعليم" };

const Experience = ({ lang }: { lang: Lang }) => {
  const items = experienceData[lang].items;
  return (
    <section id="Experience" className="mx-auto max-w-5xl px-5 py-14 md:py-20 border-t border-line">
      <h2 className="text-2xl md:text-3xl font-bold mb-10">{heading[lang]}</h2>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((it) => (
          <li key={it.title} className="py-6 grid gap-1 md:grid-cols-[10rem_1fr] md:gap-8">
            <p className="text-sm text-muted tabular-nums" dir="ltr" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
              {it.date}
            </p>
            <div>
              <h3 className="font-bold text-lg leading-snug">{it.title}</h3>
              {it.subtitle && <p className="text-sm text-muted">{it.subtitle}</p>}
              {it.desc && <p className="mt-2 text-[15px] text-muted">{it.desc}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Experience;

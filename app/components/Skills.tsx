import React from "react";
import type { Lang } from "../page";

const content = {
  en: {
    heading: "Stack",
    groups: [
      { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT", "MongoDB", "MongoDB Atlas", "MySQL"] },
      { title: "Frontend", items: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"] },
      { title: "Data & AI", items: ["Python", "OpenCV", "YOLOv8"] },
      { title: "Tools", items: ["Git", "GitHub", "Postman", "Cloudinary", "Railway", "Vercel", "Cloudflare Pages"] },
    ],
  },
  ar: {
    heading: "المهارات",
    groups: [
      { title: "الباك إند", items: ["Node.js", "Express.js", "REST APIs", "JWT", "MongoDB", "MongoDB Atlas", "MySQL"] },
      { title: "الفرونت إند", items: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"] },
      { title: "بيانات وذكاء اصطناعي", items: ["Python", "OpenCV", "YOLOv8"] },
      { title: "أدوات", items: ["Git", "GitHub", "Postman", "Cloudinary", "Railway", "Vercel", "Cloudflare Pages"] },
    ],
  },
};

const Skills = ({ lang }: { lang: Lang }) => {
  const t = content[lang];
  return (
    <section id="Skills" className="mx-auto max-w-5xl px-5 py-14 md:py-20 border-t border-line">
      <h2 className="text-2xl md:text-3xl font-bold mb-8">{t.heading}</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {t.groups.map((g) => (
          <div key={g.title}>
            <h3 className="text-sm font-semibold text-muted mb-3">{g.title}</h3>
            <ul className="space-y-1.5 text-[15px]">
              {g.items.map((s) => (
                <li key={s} dir="ltr" className="text-start">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

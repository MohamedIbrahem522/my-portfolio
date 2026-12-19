"use client";
import React, { useEffect, useRef, useState } from "react";
import { Tajawal } from "next/font/google";

// Cairo draws an isolated waw as a loop with a descender, which reads like a Latin "g"
// when the letter stands alone between two Latin words. This companion Arabic font
// is used only for that one character.
const wawFont = Tajawal({ subsets: ["arabic"], weight: ["400"], display: "swap" });

const About = ({ lang }: { lang: "ar" | "en" }) => {
  const isAr = lang === "ar";
  const [armed, setArmed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Visible in the markup first; the hidden state is only armed once JS runs,
  // so nothing can stay invisible if the script or the observer never fires.
  useEffect(() => {
    setArmed(true);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) setIsVisible(true);
      },
      { threshold: 0.1, rootMargin: "10% 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const content = {
    en: {
      photoAlt: "Mohamed Ibrahem",
      tag: "ABOUT ME",
      title: "Mohamed",
      highlight: "Ibrahem",
      lead: "I'm Mohamed Ibrahem, a full-stack developer (MERN) based in Sharqia, Egypt. I graduated in computer science from HTI in 2024.",
      body: [
        "I work mainly with React and Node.js. I built and maintain Shop From Dubai, a live Arabic e-commerce store for a client — I'm responsible for the backend, the database and deployment. I also trained 50+ students on Node.js at GDSC, Damanhour University.",
        "I currently work in technical support and data entry at a manufacturing company, alongside freelance work. I'm learning Docker, deployment and AI integration in projects.",
        "I'm looking for a junior full-stack or backend role in Cairo or remote."
      ],
      facts: [
        { label: "Location", value: "Sharqia, Egypt" },
        { label: "Graduation", value: "2024" },
        { label: "Availability", value: "Open to work", accent: true }
      ]
    },
    ar: {
      photoAlt: "محمد إبراهيم",
      tag: "من أنا",
      title: "محمد",
      highlight: "إبراهيم",
      lead: "أنا محمد إبراهيم، مطور فُل ستاك (MERN) من الشرقية، خريج علوم حاسب من المعهد العالي للتكنولوجيا 2024.",
      body: [
        "شغلي الأساسي على React و Node.js. بنيت متجر إلكتروني عربي شغال لعميل — Shop From Dubai — وأنا مسؤول عن الباك إند وقاعدة البيانات والنشر. ودرّبت أكتر من 50 طالب على Node.js في GDSC جامعة دمنهور.",
        "بشتغل حالياً دعم فني وإدخال بيانات في شركة تصنيع، وجنبها بشتغل فريلانس. بتعلم Docker والنشر ودمج الـ AI في المشاريع.",
        "بدور على فرصة junior full-stack أو backend في القاهرة أو ريموت."
      ],
      facts: [
        { label: "الموقع", value: "الشرقية، مصر" },
        { label: "التخرج", value: "2024" },
        { label: "الحالة", value: "متاح للعمل", accent: true }
      ]
    }
  };

  const t = content[lang];

  // The lone conjunction between the two Latin words is drawn with the companion
  // font so it reads as a waw instead of a "g". Every other waw on the page is
  // part of an Arabic word and keeps Cairo.
  const renderPara = (txt: string) => {
    const marker = "React و Node.js";
    if (!isAr || !txt.includes(marker)) return txt;
    const [before, after] = txt.split(marker);
    return (
      <>
        {before}React <span className={wawFont.className}>و</span> Node.js{after}
      </>
    );
  };
  const shown = !armed || isVisible;
  const step = (i: number) =>
    `transition-all duration-700 ease-out ${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`;

  return (
    <section
      ref={sectionRef}
      id="About"
      className={`relative w-full py-16 px-4 sm:px-6 overflow-hidden ${isAr ? "font-cairo" : ""}`}
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <div className={`flex justify-center ${step(0)}`}>
            <span className="px-5 py-1.5 rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/5 text-[#06b6d4] text-[10px] font-black tracking-[0.3em] uppercase mb-4 backdrop-blur-sm">
              {t.tag}
            </span>
          </div>
          <h2 className={`text-2xl md:text-5xl text-white font-bold ${step(1)}`}>
            {t.title}{" "}
            <span className="text-[#06b6d4] drop-shadow-[0_0_12px_rgba(6,182,212,0.7)]">{t.highlight}</span>
          </h2>
        </div>

        <div
          className={`relative bg-[#0a0a0b] border border-[#06b6d4]/30 rounded-[1.5rem] p-5 sm:p-8 md:max-w-3xl md:mx-auto shadow-[0_0_20px_rgba(6,182,212,0.15)] ${step(2)}`}
        >
          <div className="md:grid md:grid-cols-[minmax(0,290px)_minmax(0,1fr)] md:gap-8 md:items-start">
            <div className="mx-auto w-[68%] max-w-[260px] mb-6 md:mb-0 md:w-full md:max-w-none">
              <div className="relative">
                <img
                  src="/imges/about-scene.webp"
                  alt={t.photoAlt}
                  width={900}
                  height={1125}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-auto"
                />
              </div>
            </div>
            <div className="max-w-[62ch] md:max-w-none mx-auto">
              <p className="text-gray-200 text-[15px] sm:text-base leading-relaxed mb-4">{t.lead}</p>
              <div className="space-y-4">
                {t.body.map((para, i) => (
                  <p key={i} className="text-gray-400 text-sm leading-relaxed">
                    {renderPara(para)}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={`grid grid-cols-3 gap-2 sm:gap-3 mt-4 md:max-w-3xl md:mx-auto ${step(3)}`}>
          {t.facts.map((f) => (
            <div
              key={f.label}
              className="bg-white/[0.02] border border-white/10 rounded-2xl px-3 py-3.5 text-center"
            >
              <div className={`text-[#06b6d4] text-[9px] font-black uppercase mb-1 ${isAr ? "" : "tracking-[0.2em]"}`}>
                {f.label}
              </div>
              <div className={`text-xs font-bold ${f.accent ? "text-[#06b6d4]" : "text-gray-200"}`}>
                {f.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          #About * {
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;

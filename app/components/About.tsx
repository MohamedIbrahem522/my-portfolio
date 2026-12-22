"use client";
import React, { useEffect, useRef, useState } from "react";
import { Tajawal } from "next/font/google";
import { Download } from "lucide-react";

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
      lead: "I'm Mohamed Ibrahem, a full-stack (MERN) developer and freelancer, a Computer Science graduate.",
      body: [
        "I built Shop From Dubai, a working Arabic e-commerce store for a client, end to end: the front end, the backend, the database and the deployment.",
        "I trained 50+ students on Node.js at GDSC, Damanhour University."
      ],
      seeking: "I'm looking for a junior full-stack or backend role in Cairo or remote.",
      cvBtn: "Download CV"
    },
    ar: {
      photoAlt: "محمد إبراهيم",
      tag: "من أنا",
      title: "محمد",
      highlight: "إبراهيم",
      lead: "أنا محمد إبراهيم، مطور فل ستاك (MERN) وفريلانسر، خريج علوم حاسب.",
      body: [
        "بنيت متجر إلكتروني عربي شغال لعميل — Shop From Dubai — من الأول للآخر: الواجهة والباك إند وقاعدة البيانات والنشر.",
        "درّبت أكثر من 50 طالب على Node.js في GDSC جامعة دمنهور."
      ],
      seeking: "بدور على فرصة junior full-stack أو backend في القاهرة أو ريموت.",
      cvBtn: "تحميل الـ CV"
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
          className={`relative bg-[#0a0a0b] border border-[#06b6d4]/30 rounded-[1.5rem] p-5 sm:p-8 md:max-w-4xl md:mx-auto shadow-[0_0_20px_rgba(6,182,212,0.15)] ${step(2)}`}
        >
          <div className="md:grid md:grid-cols-[minmax(0,250px)_minmax(0,1fr)] md:items-start md:gap-9">
            <div className="w-full mb-6 md:mb-0">
              <div className="relative">
                <img
                  src="/imges/about-portrait.webp"
                  alt={t.photoAlt}
                  width={943}
                  height={1056}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-auto [mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%),linear-gradient(to_top,#000_97%,transparent_100%),linear-gradient(to_right,#000_88%,transparent_100%),linear-gradient(to_left,#000_88%,transparent_100%)] [mask-composite:intersect] md:[mask-image:linear-gradient(to_bottom,#000_80%,transparent_100%),linear-gradient(to_top,#000_96%,transparent_100%),linear-gradient(to_right,#000_86%,transparent_100%),linear-gradient(to_left,#000_86%,transparent_100%)]"
                />
              </div>
            </div>
            <div className="max-w-[46ch] md:max-w-[46ch] mx-auto md:mx-0 space-y-5">
              <div>
                <div
                  className={`h-[2px] w-16 mb-5 rounded-full ${isAr ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-[#06b6d4] via-[#06b6d4]/40 to-transparent`}
                />
                <p className="text-white text-[15px] sm:text-[17px] font-medium leading-[1.95]">
                  {renderPara(t.lead)}
                </p>
              </div>
              <div className="space-y-5">
                {t.body.map((para, i) => (
                  <p key={i} className="text-gray-400 text-[13.5px] sm:text-[14.5px] leading-[2.0]">
                    {renderPara(para)}
                  </p>
                ))}
              </div>
              <p className="text-[#06b6d4] text-[13.5px] sm:text-sm leading-[1.95]">
                {renderPara(t.seeking)}
              </p>
              <div className="pt-1">
                <a
                  href="/CV.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#06b6d4]/40 text-[#06b6d4] text-[12.5px] sm:text-[13px] font-bold hover:bg-[#06b6d4]/10 hover:border-[#06b6d4] transition-all duration-300"
                >
                  <Download size={15} /> {t.cvBtn}
                </a>
              </div>
            </div>
          </div>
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

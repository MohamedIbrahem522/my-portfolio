"use client";

import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import SkillsBar from "./components/SkillsBar";
import Skills from "./components/Skills"; 
import Experience from "./components/Experience"; 
import Projects from "./components/Projects"; 
import Contact from "./components/Contact";  

const WA_LINK = {
  ar: "https://wa.me/201228989799?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85+%D9%85%D8%AD%D9%85%D8%AF%D8%8C+%D8%B4%D9%81%D8%AA+%D9%85%D9%84%D9%81%D9%83+%D8%B9%D9%84%D9%89+%D8%A7%D9%84%D9%85%D9%88%D9%82%D8%B9+%D9%88%D8%AD%D8%A8%D9%8A%D8%AA+%D8%A3%D8%AA%D9%88%D8%A7%D8%B5%D9%84+%D9%85%D8%B9%D8%A7%D9%83.",
  en: "https://wa.me/201228989799?text=Hi+Mohamed%2C+I+found+your+portfolio+and+would+like+to+talk.",
};

export default function Home() {
  // Arabic is the default for first-time visitors; English stays one tap away.
  const [lang, setLang] = useState<"ar" | "en">("ar");

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const content = {
    en: {
      nav: [
        { name: "Home", id: "Home" },
        { name: "Skills", id: "Skills" },
        { name: "Experience", id: "Experience" },
        { name: "Projects", id: "Projects" }, 
        { name: "Contact", id: "Contact" },
      ],
      hero: {
        greeting: "Hi, I'm",
        desc: "Full-stack developer — React on the front end, Node.js on the server, with AI and computer vision (YOLO) in some projects.",
        cvBtn: "Download CV",
        contactBtn: "Let's Talk",
      },
    },
    ar: {
      nav: [
        { name: "الرئيسية", id: "Home" },
        { name: "المهارات", id: "Skills" },
        { name: "الخبرة", id: "Experience" },
        { name: "المشاريع", id: "Projects" }, 
        { name: "اتصل بي", id: "Contact" },
      ],
      hero: {
        greeting: "أهلاً، أنا",
        desc: "مطور فُل ستاك — واجهات بـ React.js وسيرفر بـ Node.js، مع دمج الذكاء الاصطناعي والرؤية الحاسوبية (YOLO) في بعض المشاريع.",
        cvBtn: "تحميل الـ CV",
        contactBtn: "تحدث معي",
      },
    },
  };

  const t = content[lang];
  
  const userData = {
    name: { en: "Mohamed Ibrahem", ar: "محمد إبراهيم" },
    image: "/imges/WhatsApp Image 2024-07-06 at 17.52.15_f09d851e-Photoroom.png",
    phone: "+201228989799",
    email: "moibrahem522@gmail.com",
  };

  return (
    <main className="bg-transparent min-h-screen"> 
      <Navbar lang={lang} setLang={setLang} t={t} />
      
      <section id="Home">
        <Hero lang={lang} t={t} userData={userData} />
      </section>
      
      <section id="About">
        <About lang={lang} />
      </section>

      <section id="Skills">
        <Skills lang={lang} />
      </section>

      <div className="mt-10">
        <SkillsBar />
      </div>

      <section id="Experience">
        <Experience lang={lang} />
      </section>
      
      <section id="Projects">
        <Projects lang={lang} />
      </section>
      
      <section id="Contact">
        <Contact lang={lang} />
      </section>

      <footer className="relative bg-transparent pt-10 pb-6 overflow-hidden border-t border-white/5">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#06b6d4]/30 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
              
              <div className="md:col-span-2 space-y-3">
                <h2 className="text-2xl font-black text-white tracking-tighter uppercase italic">
                  {lang === 'ar' ? (<>محمد <span className="text-[#06b6d4]">إبراهيم</span></>) : (<>Mohamed <span className="text-[#06b6d4]">Ibrahem</span></>)}
                </h2>
                <p className="text-gray-400 text-xs font-medium">
                  {lang === 'ar' ? "مطور برمجيات متخصص في بناء تطبيقات ويب متطورة وحلول ذكية." : "Software developer specialized in building advanced web apps and smart solutions."}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-[#06b6d4] font-black text-[10px] uppercase tracking-[0.3em] opacity-80">
                  {lang === 'ar' ? 'تابعني' : 'Follow Me'}
                </h4>
                <div className="flex flex-row items-center gap-2.5">
                  {[
                    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mohamed-ibrahem-eg' }, 
                    { name: 'GitHub', url: 'https://github.com/MohamedIbrahem522' }
                  ].map((link) => (
                    <a 
                      key={link.name} 
                      href={link.url} 
                      target="_blank" 
                      className="px-4 py-1.5 bg-white/[0.03] border border-white/10 rounded-full text-[9px] text-gray-200 font-bold hover:bg-[#06b6d4] hover:text-black transition-all"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[#06b6d4] font-black text-[11px] uppercase tracking-[0.2em]">
                  {lang === 'ar' ? 'تواصل' : 'Contact'}
                </h4>
                <div className="flex flex-col gap-2">
                  <a href={WA_LINK[lang]} target="_blank" rel="noopener noreferrer" className="text-white text-xs font-bold hover:text-[#06b6d4] transition-all">+201228989799</a>
                  <a href="mailto:moibrahem522@gmail.com" className="text-white text-xs font-bold hover:text-[#06b6d4] transition-all">moibrahem522@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-1.5 text-[10px]">
                {/* تم تعديل الاستايل هنا ليكون الاسم بنفس ستايل السنة */}
                <span className="text-gray-500 font-bold uppercase tracking-widest">
                  © 2026 {lang === 'ar' ? 'محمد إبراهيم | جميع الحقوق محفوظة' : 'Mohamed Ibrahem | All rights reserved'}
                </span>
              </div>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
                className="group flex items-center gap-2 px-5 py-2 border border-[#06b6d4]/30 rounded-full text-[#06b6d4] text-[9px] font-black hover:bg-[#06b6d4] hover:text-black transition-all"
              >
                <span>{lang === 'ar' ? 'للأعلى' : 'Back to top'}</span>
                <span className="group-hover:-translate-y-1 transition-transform">↑</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
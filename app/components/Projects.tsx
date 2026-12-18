"use client";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Github, GraduationCap, Layers, ShoppingBag, Code2, Film, Rocket, School, ExternalLink } from "lucide-react";

// Card copy keeps only claims the linked repos support (review 2026-12-17).
const Projects = ({ lang }: { lang: "ar" | "en" }) => {
  const isAr = lang === "ar";
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current && window.innerWidth < 768) {
      const { scrollLeft, offsetWidth } = scrollRef.current;
      const index = Math.round(Math.abs(scrollLeft) / (offsetWidth * 0.85));
      setActiveIndex(index);
    }
  };

  const data = {
    en: {
      tag: "MY PROJECTS",
      title: "FEATURED",
      highlight: "WORKS",
      projects: [
        { repo: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Backend", extra: { label: "Frontend repo", href: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Frontend" }, live: "https://shop-from-dubai-frontend.pages.dev/", title: "Shop From Dubai", category: "Freelance Client Project", tech: ["Node.js", "Express.js", "MongoDB", "Cloudinary", "JWT"], icon: <ShoppingBag size={22} />, desc: "Arabic (RTL) e-commerce store built for a client: REST API, JWT admin dashboard, products, categories, reviews and Cloudinary image uploads." , shots: [
          { src: "/imges/shop-from-dubai-01-home.webp", caption: "Storefront home page, Arabic RTL layout" },
          { src: "/imges/shop-from-dubai-02-categories.webp", caption: "Category browsing with filters and product grid" },
          { src: "/imges/shop-from-dubai-03-product.webp", caption: "Product detail with price, gallery and WhatsApp purchase" },
          { src: "/imges/shop-from-dubai-04-contact.webp", caption: "Order and contact: WhatsApp checkout and message form" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/PC-Store", live: "https://pc-store-six-peach.vercel.app/", liveLabel: "Live demo", title: "PC-Store", category: "Storefront Demo", tech: ["React.js", "JavaScript", "CSS", "Arabic / English (RTL)"], icon: <Code2 size={22} />, desc: "Bilingual computer-parts storefront built with React: 83 products, full Arabic RTL layout with an EN switch, category browsing and product pages. Demo only. No real orders or payments." , shots: [
          { src: "/imges/pc-store-01-home-ar.png", caption: "Home page in Arabic RTL: category bar, today's deals and category browsing" },
          { src: "/imges/pc-store-02-catalogue-ar.png", caption: "Catalogue: all 83 parts with search plus category and brand filters" },
          { src: "/imges/pc-store-03-product-mobile-ar.png", caption: "Product page on a phone: price, stock and add to cart" },
          { src: "/imges/pc-store-04-home-en.png", caption: "Same home page after switching the language to English (LTR)" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/GradProjectYOLOv8-ArEn", title: "Graduation Project (YOLOv8)", category: "Computer Vision API", tech: ["Python", "FastAPI", "YOLOv8", "PyTorch"], icon: <GraduationCap size={22} />, desc: "FastAPI service, not a website: it takes an image, runs YOLOv8 detection on it and returns the class names (optionally translated to Arabic) plus the annotated image. No UI, so there is no live demo. Graduation project graded Excellent." , shots: [
          { src: "/imges/yolo-01-docs.webp", caption: "Swagger UI from a local run: the single POST /predict endpoint" },
          { src: "/imges/yolo-02-output.webp", caption: "Output of a real /predict call on a street photo: one bus and three people, boxes drawn by YOLOv8" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/BoroBazar-Ecommerce", title: "BoroBazar E-Commerce API", category: "Backend API", tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"], icon: <Layers size={22} />, desc: "Backend only, no UI and no live demo: a REST API for a store with JWT and Google sign-in, email/OTP verification, and categories, products, users, reviews and orders, plus image uploads and transactional email. Needs a MongoDB instance to run." , shots: [
          { src: "/imges/bazaar-01-root.webp", caption: "GET / on a local run: the API's health banner" },
          { src: "/imges/bazaar-02-categories.webp", caption: "GET /api/categories against a local MongoDB, with three sample categories inserted for the screenshot" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/mo-movie", live: "https://mo-movie.vercel.app/", liveLabel: "Live demo", title: "MO Movie", category: "Arabic Streaming UI", tech: ["Next.js", "Tailwind CSS", "TMDB API"], icon: <Film size={22} />, desc: "Arabic-first, right-to-left streaming browser built on the TMDB API: a featured hero, weekly trending rows, film pages with cast, runtime and budget, search in Arabic or English, and a watchlist you keep in the browser. Browsing only, with no playback." , shots: [
          { src: "/imges/movie-ar-01-home.webp", caption: "Home: featured film hero and the weekly trending row" },
          { src: "/imges/movie-ar-02-film.webp", caption: "Film page: synopsis, cast and the details card" },
          { src: "/imges/movie-ar-03-search.webp", caption: "Search results for \"حرب\", 20 films on the first page" },
          { src: "/imges/movie-ar-04-mobile.webp", caption: "Home on a phone, 390px wide" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/Book-Store", live: "https://book-store-7gck.vercel.app/", liveLabel: "Live demo", title: "Book Store", category: "Arabic Bookshop", tech: ["HTML", "CSS", "JavaScript"], icon: <Rocket size={22} />, desc: "Arabic-first bookshop: a featured pick with discount pricing, a 26-book catalogue with category and price filters, a book page with stock and add-to-cart, a cart that persists in the browser, and a light and dark theme. Static front end, no backend." , shots: [
          { src: "/imges/book-ar-01-home.webp", caption: "Home: the featured book and this week's offers" },
          { src: "/imges/book-ar-02-catalogue.webp", caption: "Catalogue: all 26 books with category filters" },
          { src: "/imges/book-ar-03-book.webp", caption: "Book page: price, stock and add to cart" },
          { src: "/imges/book-ar-04-dark.webp", caption: "The same home page in the dark theme" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/Eduford-project", live: "https://eduford-project-phi.vercel.app/", liveLabel: "Live demo", title: "Eduford University Page", category: "Static Landing Page", tech: ["HTML", "CSS", "Bootstrap 5"], icon: <School size={22} />, desc: "Single-page university site built with Bootstrap 5: full-bleed hero, three course cards, campus and facilities sections, testimonials and a contact form. Front-end only, and most section copy is still placeholder text." , shots: [
          { src: "/imges/eduford-01-home.webp", caption: "Home hero: full-bleed campus photo and the main call to action" },
          { src: "/imges/eduford-02-courses.webp", caption: "Courses We Offer: three course cards" },
          { src: "/imges/eduford-03-campus.webp", caption: "Our Global Campus photo band" },
          { src: "/imges/eduford-04-mobile.webp", caption: "Home page on a phone, 390px wide" }
        ], }
      ]
    },
    ar: {
      tag: "مـشـاريـعـي",
      title: "أبـرز",
      highlight: "الأعـمـال",
      projects: [
        { repo: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Backend", extra: { label: "ريبو الواجهة", href: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Frontend" }, live: "https://shop-from-dubai-frontend.pages.dev/", title: "Shop From Dubai", category: "مشروع لعميل", tech: ["Node.js", "Express.js", "MongoDB", "Cloudinary", "JWT"], icon: <ShoppingBag size={22} />, desc: "متجر إلكتروني عربي (RTL) تم بناؤه لعميل: واجهة REST API، لوحة تحكم بمصادقة JWT، منتجات وتصنيفات وتقييمات ورفع صور عبر Cloudinary." , shots: [
          { src: "/imges/shop-from-dubai-01-home.webp", caption: "الصفحة الرئيسية للمتجر بواجهة عربية (RTL)" },
          { src: "/imges/shop-from-dubai-02-categories.webp", caption: "تصفح التصنيفات مع الفلاتر وشبكة المنتجات" },
          { src: "/imges/shop-from-dubai-03-product.webp", caption: "تفاصيل المنتج: السعر والمعرض والشراء عبر واتساب" },
          { src: "/imges/shop-from-dubai-04-contact.webp", caption: "الطلب والتواصل: الشراء عبر واتساب ونموذج المراسلة" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/PC-Store", live: "https://pc-store-six-peach.vercel.app/", liveLabel: "نسخة تجريبية مباشرة", title: "متجر الحاسوب PC-Store", category: "واجهة متجر (ديمو)", tech: ["React.js", "JavaScript", "CSS", "عربي / إنجليزي (RTL)"], icon: <Code2 size={22} />, desc: "واجهة متجر أجهزة كمبيوتر ثنائية اللغة (عربي RTL وإنجليزي) مبنية بـ React: 83 منتجاً، تصفح بالأقسام وصفحات منتجات. للعرض فقط، لا توجد طلبات أو مدفوعات حقيقية." , shots: [
          { src: "/imges/pc-store-01-home-ar.png", caption: "الصفحة الرئيسية بواجهة عربية (RTL): شريط الأقسام وعروض النهارده وتصفح الأقسام" },
          { src: "/imges/pc-store-02-catalogue-ar.png", caption: "الكتالوج: كل الـ83 قطعة مع بحث وفلترة بالقسم والماركة" },
          { src: "/imges/pc-store-03-product-mobile-ar.png", caption: "صفحة المنتج على الموبايل: السعر والمخزون وأضف للسلة" },
          { src: "/imges/pc-store-04-home-en.png", caption: "نفس الصفحة الرئيسية بعد التبديل للإنجليزية (LTR)" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/GradProjectYOLOv8-ArEn", title: "مشروع التخرج (YOLOv8)", category: "واجهة برمجية لرؤية حاسوبية", tech: ["Python", "FastAPI", "YOLOv8", "PyTorch"], icon: <GraduationCap size={22} />, desc: "خدمة FastAPI وليست موقعًا: تستقبل صورة، تشغّل عليها كشف YOLOv8، وترجع أسماء الأصناف (مع إمكانية ترجمتها للعربية) والصورة نفسها بعد رسم المربعات. لا توجد واجهة، لذلك لا نسخة تجريبية مباشرة. تقدير مشروع التخرج: امتياز." , shots: [
          { src: "/imges/yolo-01-docs.webp", caption: "واجهة Swagger من تشغيل محلي: نقطة النهاية الوحيدة POST /predict" },
          { src: "/imges/yolo-02-output.webp", caption: "نتيجة نداء حقيقي لـ /predict على صورة شارع: أتوبيس وثلاثة أشخاص، والمربعات مرسومة بـ YOLOv8" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/BoroBazar-Ecommerce", title: "BoroBazar (API لمتجر إلكتروني)", category: "واجهة برمجية خلفية", tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"], icon: <Layers size={22} />, desc: "خلفية فقط، بدون واجهة وبدون نسخة تجريبية: واجهة REST لمتجر فيها تسجيل دخول بـ JWT وجوجل، وتأكيد بالبريد ورمز OTP، وأقسام ومنتجات ومستخدمين وتقييمات وطلبات، مع رفع الصور والبريد التلقائي. تحتاج قاعدة MongoDB لتعمل." , shots: [
          { src: "/imges/bazaar-01-root.webp", caption: "استجابة GET / من تشغيل محلي: رسالة تعريف الـ API" },
          { src: "/imges/bazaar-02-categories.webp", caption: "استجابة /api/categories من MongoDB محلي، مع ثلاثة أقسام تجريبية أُدخلت للتصوير" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/mo-movie", live: "https://mo-movie.vercel.app/", liveLabel: "نسخة تجريبية مباشرة", title: "منصة MO Movie", category: "واجهة بث عربية", tech: ["Next.js", "Tailwind CSS", "TMDB API"], icon: <Film size={22} />, desc: "متصفح أفلام عربي بالكامل من اليمين لليسار مبني على TMDB: بانر لفيلم مميز، وقوائم الأكثر رواجًا، وصفحة فيلم فيها طاقم التمثيل والمدة والميزانية، وبحث بالعربية أو الإنجليزية، وقائمة مشاهدة محفوظة في المتصفح. للاستعراض فقط، بدون تشغيل." , shots: [
          { src: "/imges/movie-ar-01-home.webp", caption: "الرئيسية: بانر الفيلم المميز وقائمة الأكثر رواجًا" },
          { src: "/imges/movie-ar-02-film.webp", caption: "صفحة الفيلم: القصة وطاقم التمثيل وبطاقة التفاصيل" },
          { src: "/imges/movie-ar-03-search.webp", caption: "نتائج البحث عن «حرب»: 20 فيلمًا في الصفحة الأولى" },
          { src: "/imges/movie-ar-04-mobile.webp", caption: "الرئيسية على الموبايل بعرض 390 بكسل" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/Book-Store", live: "https://book-store-7gck.vercel.app/", liveLabel: "نسخة تجريبية مباشرة", title: "متجر الكتب Book Store", category: "مكتبة عربية", tech: ["HTML", "CSS", "JavaScript"], icon: <Rocket size={22} />, desc: "مكتبة عربية: كتاب مميز بخصم، وفهرس فيه 26 كتابًا مع فلاتر للأقسام والسعر، وصفحة كتاب فيها المخزون والشراء، وسلة محفوظة في المتصفح، ووضع نهاري وليلي. واجهة ثابتة بدون خادم." , shots: [
          { src: "/imges/book-ar-01-home.webp", caption: "الرئيسية: الكتاب المميز وعروض الأسبوع" },
          { src: "/imges/book-ar-02-catalogue.webp", caption: "كل الكتب: 26 كتابًا مع فلاتر الأقسام" },
          { src: "/imges/book-ar-03-book.webp", caption: "صفحة كتاب: السعر والمخزون والشراء" },
          { src: "/imges/book-ar-04-dark.webp", caption: "نفس الرئيسية في الوضع الليلي" }
        ], },
        { repo: "https://github.com/MohamedIbrahem522/Eduford-project", live: "https://eduford-project-phi.vercel.app/", liveLabel: "نسخة تجريبية مباشرة", title: "بوابة Eduford الجامعية", category: "صفحة تعريفية ثابتة", tech: ["HTML", "CSS", "Bootstrap 5"], icon: <School size={22} />, desc: "صفحة تعريفية لجامعة مبنية بـ Bootstrap 5: بانر بصورة الحرم، وثلاث بطاقات للكورسات، وأقسام الحرم والمرافق وآراء الطلبة، ونموذج تواصل. واجهة فقط، وأغلب النصوص لسه تجريبية." , shots: [
          { src: "/imges/eduford-01-home.webp", caption: "الصفحة الرئيسية: صورة الحرم وبانر البداية" },
          { src: "/imges/eduford-02-courses.webp", caption: "قسم الكورسات: ثلاث بطاقات" },
          { src: "/imges/eduford-03-campus.webp", caption: "قسم الحرم الجامعي العالمي" },
          { src: "/imges/eduford-04-mobile.webp", caption: "الصفحة الرئيسية على الموبايل بعرض 390 بكسل" }
        ], }
      ]
    }
  };

  const t = data[lang];

  return (
    /* تم استبدال bg-[#020202] بـ bg-transparent */
    <section id="Projects" className="py-20 md:py-32 bg-transparent relative overflow-hidden" dir={isAr ? "rtl" : "ltr"}>
      
      {/* تم حذف Background Glows (div التوهجات) من هنا لضمان ظهور النقط المتحركة بوضوح */}

      <div className="max-w-7xl mx-auto px-5 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10"
          >
             <Code2 size={14} className="text-cyan-400" />
             <span className="text-cyan-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em]">{t.tag}</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl text-white font-bold tracking-tighter">
            {t.title} <span className="text-cyan-500 drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]">{t.highlight}</span>
          </h2>
        </div>

        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory gap-8 md:gap-10 pb-10 md:pb-0"
        >
          {t.projects.map((project, idx) => {
            const shots = "shots" in project ? project.shots : undefined;
            return (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`min-w-[85vw] md:min-w-full snap-center group relative h-full ${shots ? "md:col-span-3" : ""}`}
            >
              <div className="absolute inset-0 bg-cyan-500/10 blur-2xl rounded-[2.5rem] opacity-60 md:group-hover:opacity-100 md:group-hover:bg-cyan-500/20 transition-all duration-700"></div>
              
              <div className="relative flex flex-col h-full bg-[#080808]/90 backdrop-blur-2xl border border-cyan-500/30 rounded-[2.5rem] p-8 transition-all duration-500 md:group-hover:border-cyan-500 md:group-hover:shadow-[0_0_40px_rgba(6,182,212,0.3)] md:group-hover:-translate-y-3 overflow-hidden">
                
                <div className="mb-6 flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  <span className="text-[10px] font-black text-cyan-400/80 tracking-[0.15em] uppercase">{project.category}</span>
                </div>

                <div className={shots ? "grid lg:grid-cols-12 gap-8 lg:gap-10" : "contents"}>
                  {shots && (
                  <div className="lg:col-span-8 xl:col-span-9 lg:order-2">
                    <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:gap-6">
                      {shots.map((shot, i) => (
                        <figure key={i} className="min-w-[82%] snap-center md:min-w-0">
                          <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-black/40 shadow-[0_0_20px_rgba(6,182,212,0.12)]">
                            <img src={shot.src} alt={shot.caption} loading="lazy" className="block w-full h-auto" />
                          </div>
                          <figcaption className="mt-2 flex items-start gap-2 text-[10px] md:text-xs font-bold text-gray-400 leading-relaxed">
                            <span className="text-cyan-400/80 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                            <span>{shot.caption}</span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                  )}
                  <div className={shots ? "lg:col-span-4 xl:col-span-3 flex flex-col lg:order-1" : "contents"}>
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full opacity-50"></div>
                      <div className="relative w-14 h-14 bg-black border border-cyan-500/40 rounded-2xl flex items-center justify-center text-cyan-400 md:group-hover:text-black md:group-hover:bg-cyan-500 transition-all duration-500 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                        {project.icon}
                      </div>
                    </div>

                    <div className="flex-grow text-start">
                      <h3 className="text-2xl text-white font-bold mb-4 md:group-hover:text-cyan-400 transition-colors leading-tight">{project.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-8 font-medium opacity-80 md:group-hover:opacity-100">{project.desc}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-10 mt-auto">
                      {project.tech.map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-cyan-500/5 border border-cyan-500/20 rounded-lg text-[10px] text-cyan-200/70 font-bold md:group-hover:border-cyan-500/50 md:group-hover:text-cyan-100 transition-all">{tag}</span>
                      ))}
                    </div>

                    <div className="pt-6 border-t border-white/10">
                      {"live" in project && project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group/live w-full px-2 mb-3">
                          <span className="text-[11px] font-black text-cyan-400 md:group-hover/live:text-cyan-300 transition-colors tracking-widest uppercase">{project.liveLabel ? project.liveLabel : (isAr ? "زيارة الموقع الحي" : "Live Site")}</span>
                          <div className="w-10 h-10 rounded-full bg-cyan-500 border border-cyan-400 flex items-center justify-center text-black transition-all duration-500 md:group-hover/live:scale-110">
                            <ExternalLink size={18} />
                          </div>
                        </a>
                      )}
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group/btn w-full px-2">
                        <span className="text-[11px] font-black text-gray-500 md:group-hover/btn:text-cyan-400 transition-colors tracking-widest uppercase">View Project</span>
                        <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 md:group-hover/btn:bg-cyan-500 md:group-hover/btn:text-black transition-all duration-500 md:group-hover/btn:rotate-[360deg]">
                          <Github size={18} />
                        </div>
                      </a>
                      {"extra" in project && project.extra && (
                        <a href={project.extra.href} target="_blank" rel="noopener noreferrer" className="block mt-3 px-2 text-[11px] font-black text-cyan-400/80 hover:text-cyan-300 tracking-widest uppercase">{project.extra.label} ↗</a>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
            );
          })}
        </div>

        <div className="flex md:hidden justify-center gap-2 mt-2">
          {t.projects.map((_, i) => (
            <div 
              key={i}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                activeIndex === i ? "w-8 bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default Projects;

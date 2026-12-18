// Card copy keeps only claims the linked repos support (review 2026-12-17).
export const projectData = {
  en: {
    tag: "MY PROJECTS",
    title: "FEATURED",
    highlight: "WORKS",
    projects: [
      { repo: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Backend", extra: { label: "Frontend repo", href: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Frontend" }, live: "https://shop-from-dubai-frontend.pages.dev/", title: "Shop From Dubai", category: "Freelance Client Project", tech: ["Node.js", "Express.js", "MongoDB", "Cloudinary", "JWT"], desc: "Arabic (RTL) e-commerce store built for a client: REST API, JWT admin dashboard, products, categories, reviews and Cloudinary image uploads." , shots: [
        { src: "/imges/cover-sfd.webp", caption: "Storefront home page, Arabic RTL layout" },
        { src: "/imges/shop-from-dubai-02-categories.webp", caption: "Category browsing with filters and product grid" },
        { src: "/imges/shop-from-dubai-03-product.webp", caption: "Product detail with price, gallery and WhatsApp purchase" },
        { src: "/imges/shop-from-dubai-04-contact.webp", caption: "Order and contact: WhatsApp checkout and message form" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/PC-Store", live: "https://pc-store-six-peach.vercel.app/", liveLabel: "Live demo", title: "PC-Store", category: "Storefront Demo", tech: ["React 18", "React Router", "MUI", "Arabic / English (RTL)"], desc: "Bilingual computer-parts storefront built with React: 83 products, full Arabic RTL layout with an EN switch, category browsing and product pages. Demo only. No real orders or payments." , shots: [
        { src: "/imges/cover-pc.webp", caption: "Home page in Arabic RTL: category bar, today's deals and category browsing" },
        { src: "/imges/pc-store-02-catalogue-ar.webp", caption: "Catalogue: all 83 parts with search plus category and brand filters" },
        { src: "/imges/pc-store-03-product-mobile-ar.webp", caption: "Product page on a phone: price, stock and add to cart" },
        { src: "/imges/pc-store-04-home-en.webp", caption: "Same home page after switching the language to English (LTR)" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/GradProjectYOLOv8-ArEn", live: "https://gradprojectyolov8-aren.pages.dev/live", liveLabel: "Live demo", title: "Graduation Project (YOLOv8)", category: "Computer Vision Demo", tech: ["Python", "FastAPI", "YOLOv8", "PyTorch"], desc: "A live page for my graduation project: upload a photo or turn on the camera and YOLOv8 draws a box around every object it finds, with labels in Arabic or English. The model is the graduation-project one, not a trained production model, and the first visit downloads it, about 13 MB, then the browser caches it and detection runs there." , shots: [
        { src: "/imges/yolo-01-live.webp", caption: "The live camera demo: the model runs in the browser and boxes the bus and three people as they move" },
        { src: "/imges/yolo-02-output.webp", caption: "The annotated image the API returns for that photo: boxes drawn by YOLOv8 on the original" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/BoroBazar-Ecommerce", live: "https://borobazar-api-demo.moibrahem522.workers.dev", liveLabel: "Live demo", title: "BoroBazar E-Commerce API", category: "Backend API", tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"], desc: "A hosted demo of the store API: its explorer page shows live categories and products from the running service and lets you try the read-only endpoints. The demo keeps its sample data in memory, so it resets when the instance restarts. The real API in the repo is the MongoDB one, with JWT and Google sign-in, OTP email verification, uploads, reviews and orders. No shop UI, only the API and its explorer page." , shots: [
        { src: "/imges/cover-bazaar2.webp", caption: "The API explorer page: what the API does, its status and the sample data" },
        { src: "/imges/bazaar-02-health.webp", caption: "GET /health on a demo run: an in-memory store, five categories and twelve products" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/mo-movie", live: "https://mo-movie.vercel.app/", liveLabel: "Live demo", title: "MO Movie", category: "Arabic Streaming UI", tech: ["Next.js", "Tailwind CSS", "TMDB API"], desc: "Arabic-first, right-to-left streaming browser built on the TMDB API: a featured hero, weekly trending rows, film pages with cast, runtime and budget, search in Arabic or English, and a watchlist you keep in the browser. Browsing only, with no playback." , shots: [
        { src: "/imges/cover-movie.webp", caption: "Home: featured film hero and the weekly trending row" },
        { src: "/imges/movie-ar-02-film.webp", caption: "Film page: synopsis, cast and the details card" },
        { src: "/imges/movie-ar-03-search.webp", caption: "Search results for \"حرب\", 20 films on the first page" },
        { src: "/imges/movie-ar-04-mobile.webp", caption: "Home on a phone, 390px wide" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/Book-Store", live: "https://book-store-7gck.vercel.app/", liveLabel: "Live demo", title: "Book Store", category: "Arabic Bookshop", tech: ["HTML", "CSS", "JavaScript"], desc: "Arabic-first bookshop: a featured pick with discount pricing, a 26-book catalogue with category and price filters, a book page with stock and add-to-cart, a cart that persists in the browser, and a light and dark theme. Static front end, no backend." , shots: [
        { src: "/imges/book-ar-04-dark.webp", caption: "Home in the dark theme: the featured book and offers" },
        { src: "/imges/book-ar-01-home.webp", caption: "Home in the light theme" },
        { src: "/imges/book-ar-02-catalogue.webp", caption: "Catalogue: all 26 books with category filters" },
        { src: "/imges/book-ar-03-book.webp", caption: "Book page: price, stock and add to cart" }
      ], },
    ]
  },
  ar: {
    tag: "مـشـاريـعـي",
    title: "أبـرز",
    highlight: "الأعـمـال",
    projects: [
      { repo: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Backend", extra: { label: "ريبو الواجهة", href: "https://github.com/MohamedIbrahem522/Shop-From-Dubai-Frontend" }, live: "https://shop-from-dubai-frontend.pages.dev/", title: "Shop From Dubai", category: "مشروع لعميل", tech: ["Node.js", "Express.js", "MongoDB", "Cloudinary", "JWT"], desc: "متجر إلكتروني عربي (RTL) تم بناؤه لعميل: واجهة REST API، لوحة تحكم بمصادقة JWT، منتجات وتصنيفات وتقييمات ورفع صور عبر Cloudinary." , shots: [
        { src: "/imges/cover-sfd.webp", caption: "الصفحة الرئيسية للمتجر بواجهة عربية (RTL)" },
        { src: "/imges/shop-from-dubai-02-categories.webp", caption: "تصفح التصنيفات مع الفلاتر وشبكة المنتجات" },
        { src: "/imges/shop-from-dubai-03-product.webp", caption: "تفاصيل المنتج: السعر والمعرض والشراء عبر واتساب" },
        { src: "/imges/shop-from-dubai-04-contact.webp", caption: "الطلب والتواصل: الشراء عبر واتساب ونموذج المراسلة" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/PC-Store", live: "https://pc-store-six-peach.vercel.app/", liveLabel: "نسخة تجريبية مباشرة", title: "متجر الحاسوب PC-Store", category: "واجهة متجر (ديمو)", tech: ["React 18", "React Router", "MUI", "عربي / إنجليزي (RTL)"], desc: "واجهة متجر أجهزة كمبيوتر ثنائية اللغة (عربي RTL وإنجليزي) مبنية بـ React: 83 منتجاً، تصفح بالأقسام وصفحات منتجات. للعرض فقط، لا توجد طلبات أو مدفوعات حقيقية." , shots: [
        { src: "/imges/cover-pc.webp", caption: "الصفحة الرئيسية بواجهة عربية (RTL): شريط الأقسام وعروض النهارده وتصفح الأقسام" },
        { src: "/imges/pc-store-02-catalogue-ar.webp", caption: "الكتالوج: كل الـ83 قطعة مع بحث وفلترة بالقسم والماركة" },
        { src: "/imges/pc-store-03-product-mobile-ar.webp", caption: "صفحة المنتج على الموبايل: السعر والمخزون وأضف للسلة" },
        { src: "/imges/pc-store-04-home-en.webp", caption: "نفس الصفحة الرئيسية بعد التبديل للإنجليزية (LTR)" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/GradProjectYOLOv8-ArEn", live: "https://gradprojectyolov8-aren.pages.dev/live", liveLabel: "نسخة تجريبية مباشرة", title: "مشروع التخرج (YOLOv8)", category: "ديمو رؤية حاسوبية", tech: ["Python", "FastAPI", "YOLOv8", "PyTorch"], desc: "صفحة مباشرة لمشروع تخرجي: ارفع صورة أو شغّل الكاميرا، وYOLOv8 يرسم مربعًا حول كل جسم يجده ويكتب اسمه عربي أو إنجليزي. الموديل هو موديل مشروع التخرج، مش موديل إنتاج مدرَّب، وأول زيارة بتنزّله (حوالي 13 ميجابايت) وبعدها المتصفح بيحتفظ بيه والكشف بيتم عليه." , shots: [
        { src: "/imges/yolo-01-live.webp", caption: "الديمو المباشر بالكاميرا: الموديل شغال جوه المتصفح وبيرسم المربعات على الأتوبيس وثلاثة أشخاص وهم بيتحركوا" },
        { src: "/imges/yolo-02-output.webp", caption: "الصورة اللي الـ API بيرجعها لنفس الصورة: مربعات YOLOv8 مرسومة على الأصل" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/BoroBazar-Ecommerce", live: "https://borobazar-api-demo.moibrahem522.workers.dev", liveLabel: "نسخة تجريبية مباشرة", title: "BoroBazar (API لمتجر إلكتروني)", category: "واجهة برمجية خلفية", tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"], desc: "نسخة تجريبية مستضافة من الـ API: صفحة الاستكشاف بتعرض الأقسام والمنتجات الحية من الخدمة الشغالة وتخليك تجرّب نقاط القراءة. البيانات التجريبية محفوظة في الذاكرة فبتتصفّر لما الـ instance يعيد التشغيل. الـ API الحقيقي في الريبو هو نسخة MongoDB، فيها JWT وتسجيل بجوجل وتحقق OTP بالبريد ورفع صور وتقييمات وطلبات. مفيش واجهة متجر، بس الـ API وصفحة الاستكشاف." , shots: [
        { src: "/imges/cover-bazaar2.webp", caption: "صفحة استكشاف الـ API: بيعمل إيه وحالته والبيانات التجريبية" },
        { src: "/imges/bazaar-02-health.webp", caption: "استجابة /health من تشغيل تجريبي: مخزن في الذاكرة، بخمسة أقسام واثني عشر منتجًا" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/mo-movie", live: "https://mo-movie.vercel.app/", liveLabel: "نسخة تجريبية مباشرة", title: "منصة MO Movie", category: "واجهة بث عربية", tech: ["Next.js", "Tailwind CSS", "TMDB API"], desc: "متصفح أفلام عربي بالكامل من اليمين لليسار مبني على TMDB: بانر لفيلم مميز، وقوائم الأكثر رواجًا، وصفحة فيلم فيها طاقم التمثيل والمدة والميزانية، وبحث بالعربية أو الإنجليزية، وقائمة مشاهدة محفوظة في المتصفح. للاستعراض فقط، بدون تشغيل." , shots: [
        { src: "/imges/cover-movie.webp", caption: "الرئيسية: بانر الفيلم المميز وقائمة الأكثر رواجًا" },
        { src: "/imges/movie-ar-02-film.webp", caption: "صفحة الفيلم: القصة وطاقم التمثيل وبطاقة التفاصيل" },
        { src: "/imges/movie-ar-03-search.webp", caption: "نتائج البحث عن «حرب»: 20 فيلمًا في الصفحة الأولى" },
        { src: "/imges/movie-ar-04-mobile.webp", caption: "الرئيسية على الموبايل بعرض 390 بكسل" }
      ], },
      { repo: "https://github.com/MohamedIbrahem522/Book-Store", live: "https://book-store-7gck.vercel.app/", liveLabel: "نسخة تجريبية مباشرة", title: "متجر الكتب Book Store", category: "مكتبة عربية", tech: ["HTML", "CSS", "JavaScript"], desc: "مكتبة عربية: كتاب مميز بخصم، وفهرس فيه 26 كتابًا مع فلاتر للأقسام والسعر، وصفحة كتاب فيها المخزون والشراء، وسلة محفوظة في المتصفح، ووضع نهاري وليلي. واجهة ثابتة بدون خادم." , shots: [
        { src: "/imges/book-ar-04-dark.webp", caption: "الرئيسية في الوضع الليلي" },
        { src: "/imges/book-ar-01-home.webp", caption: "الرئيسية في الوضع الفاتح" },
        { src: "/imges/book-ar-02-catalogue.webp", caption: "كل الكتب: 26 كتابًا مع فلاتر الأقسام" },
        { src: "/imges/book-ar-03-book.webp", caption: "صفحة كتاب: السعر والمخزون والشراء" }
      ], },
    ]
  }
};

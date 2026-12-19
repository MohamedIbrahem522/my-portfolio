"use client";
import React, { useEffect, useState, useRef } from "react";
import { Mail, Phone, Send, MessageSquare, Sparkles, Linkedin, Github, Copy, Check } from "lucide-react";

const WA = {
  ar: "https://wa.me/201228989799?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85+%D9%85%D8%AD%D9%85%D8%AF%D8%8C+%D8%B4%D9%81%D8%AA+%D9%85%D9%84%D9%81%D9%83+%D8%B9%D9%84%D9%89+%D8%A7%D9%84%D9%85%D9%88%D9%82%D8%B9+%D9%88%D8%AD%D8%A8%D9%8A%D8%AA+%D8%A3%D8%AA%D9%88%D8%A7%D8%B5%D9%84+%D9%85%D8%B9%D8%A7%D9%83.",
  en: "https://wa.me/201228989799?text=Hi+Mohamed%2C+I+found+your+portfolio+and+would+like+to+talk.",
};

const EMAIL = "moibrahem522@gmail.com";

const Contact = ({ lang }: { lang: "ar" | "en" }) => {
  const isAr = lang === "ar";
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: "", phone: "", msg: "" });
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      `*Mohamed Portfolio | New Message*%0A` +
      `${isAr ? "الاسم" : "Name"}: ${formData.name}%0A` +
      `${isAr ? "الهاتف" : "Phone"}: ${formData.phone}%0A` +
      `${isAr ? "الرسالة" : "Message"}: ${formData.msg}`;
    window.open(`https://wa.me/201228989799?text=${text}`, "_blank");
    setFormData({ name: "", phone: "", msg: "" });
  };

  const t = {
    en: {
      tag: "READY TO START?",
      title: "Contact",
      highlight: "Me",
      lead: "The fastest way is a WhatsApp message. Email works too, and both links below are the same person.",
      cta: "Let's talk",
      emailLabel: "Email",
      copy: "Copy",
      copied: "Copied",
      phoneLabel: "Phone",
      phoneNote: "Tap to message on WhatsApp",
      linksLabel: "Elsewhere",
      form: { name: "Full Name", phone: "Phone Number", msg: "Message", btn: "Send to WhatsApp", or: "Or write the details and I will get back to you" },
    },
    ar: {
      tag: "هل أنت مستعد؟",
      title: "تواصل",
      highlight: "معي",
      lead: "أسرع طريقة رسالة واتساب. والإيميل متاح كمان، واللينكات تحت كلها بتوصل لنفس الشخص.",
      cta: "تحدث معي",
      emailLabel: "الإيميل",
      copy: "نسخ",
      copied: "تم النسخ",
      phoneLabel: "الموبايل",
      phoneNote: "اضغط لترسل رسالة واتساب",
      linksLabel: "على المنصات",
      form: { name: "الاسم بالكامل", phone: "رقم الهاتف", msg: "الرسالة", btn: "إرسال للواتساب", or: "أو اكتب التفاصيل وأنا أرد عليك" },
    },
  }[lang];

  const wa = WA[lang];

  return (
    <section ref={sectionRef} id="Contact" className={`relative w-full bg-transparent py-16 md:py-24 px-4 overflow-hidden ${isAr ? "font-cairo" : ""}`} dir={isAr ? "rtl" : "ltr"}>
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/5">
            <Sparkles size={12} className="text-[#06b6d4] animate-bounce" />
            <span className="text-[#06b6d4] text-[9px] font-black tracking-[0.2em] uppercase">{t.tag}</span>
          </div>
          <h2 className={`text-3xl md:text-5xl text-white font-black transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
            {t.title} <span className="text-[#06b6d4] drop-shadow-[0_0_15px_rgba(6,182,212,0.8)]">{t.highlight}</span>
          </h2>
        </div>

        <div className="relative rounded-[2.5rem] border border-cyan-500/30 bg-[#0a0a0b]/90 backdrop-blur-2xl p-5 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-5 md:gap-8 md:items-start">
            <div className="flex flex-col gap-4">
              <p className="text-white/60 text-sm leading-relaxed">{t.lead}</p>

              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-[#06b6d4] text-[#050505] font-black text-sm md:text-base hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] active:scale-[0.99] transition-all"
              >
                <MessageSquare size={18} /> {t.cta}
              </a>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 shrink-0 rounded-lg bg-[#06b6d4]/10 flex items-center justify-center text-[#06b6d4] border border-[#06b6d4]/20">
                      <Mail size={16} />
                    </div>
                    <div className="min-w-0 text-start">
                      <p className="text-gray-500 text-[9px] font-bold uppercase tracking-widest">{t.emailLabel}</p>
                      <a href={`mailto:${EMAIL}`} className="block text-white font-bold text-xs md:text-sm truncate hover:text-[#06b6d4] transition-colors">{EMAIL}</a>
                    </div>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-300 hover:border-[#06b6d4]/50 hover:text-[#06b6d4] transition-all"
                    aria-label={t.copy}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? t.copied : t.copy}</span>
                  </button>
                </div>
              </div>

              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex items-center gap-3 hover:border-[#06b6d4]/40 transition-all"
              >
                <div className="w-9 h-9 shrink-0 rounded-lg bg-[#06b6d4]/10 flex items-center justify-center text-[#06b6d4] border border-[#06b6d4]/20">
                  <Phone size={16} />
                </div>
                <div className="text-start">
                  <p className="text-gray-500 text-[9px] font-bold uppercase tracking-widest">{t.phoneLabel}</p>
                  <p className="text-white font-bold text-xs md:text-sm" style={{ direction: "ltr" }}>{isAr ? "01228989799" : "+201228989799"}</p>
                  <p className="text-[10px] text-white/35">{t.phoneNote}</p>
                </div>
              </a>

              <div className="pt-1">
                <p className="text-gray-500 text-[9px] font-bold uppercase tracking-widest mb-3">{t.linksLabel}</p>
                <div className="flex flex-wrap gap-3">
                  <a href="https://www.linkedin.com/in/mohamed-ibrahem-eg" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-[#0a0a0b] text-gray-300 hover:border-[#06b6d4]/50 hover:text-[#06b6d4] hover:shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all">
                    <Linkedin size={16} /> <span className="text-xs font-bold">LinkedIn</span>
                  </a>
                  <a href="https://github.com/MohamedIbrahem522" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-[#0a0a0b] text-gray-300 hover:border-[#06b6d4]/50 hover:text-[#06b6d4] hover:shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all">
                    <Github size={16} /> <span className="text-xs font-bold">GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowForm((v) => !v)}
              className="md:hidden flex items-center justify-center gap-2 w-full py-3 rounded-2xl border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:border-[#06b6d4]/40 hover:text-[#06b6d4] transition-all"
            >
              {showForm ? (isAr ? "إخفاء النموذج" : "Hide the form") : t.form.or}
            </button>

            <div className={`relative rounded-2xl border border-white/10 bg-white/[0.02] p-5 ${showForm ? "block" : "hidden"} md:block`}>
              <p className="mb-4 text-center text-[10px] text-gray-500 font-bold uppercase tracking-widest">{t.form.or}</p>
              <form onSubmit={handleWhatsAppSend} className="space-y-3.5 text-start">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest px-1">{t.form.name}</label>
                  <input
                    type="text" required
                    value={formData.name}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-[#06b6d4] focus:outline-none focus:bg-[#06b6d4]/5 transition-all"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest px-1">{t.form.phone}</label>
                  <input
                    type="tel" required
                    value={formData.phone}
                    style={{ direction: "ltr" }}
                    className={`w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-[#06b6d4] focus:outline-none focus:bg-[#06b6d4]/5 transition-all ${isAr ? "text-right focus:text-left" : ""}`}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest px-1">{t.form.msg}</label>
                  <textarea
                    rows={2} required
                    value={formData.msg}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-[#06b6d4] focus:outline-none focus:bg-[#06b6d4]/5 transition-all resize-none"
                    onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                  ></textarea>
                </div>
                <button type="submit" className="w-full py-3.5 bg-[#06b6d4] text-[#050505] font-black rounded-xl hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-[10px]">
                  {t.form.btn} <Send size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

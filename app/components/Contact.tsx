"use client";
import React, { useState } from "react";
import type { Lang } from "../page";
import { links } from "../page";

const copy = {
  en: {
    heading: "Contact",
    email: "Email me",
    or: "or send a WhatsApp message",
    name: "Full name",
    phone: "Phone number",
    msg: "Message",
    btn: "Send on WhatsApp",
    labels: { email: "Email", phone: "Phone", github: "GitHub", linkedin: "LinkedIn", whatsapp: "WhatsApp" },
  },
  ar: {
    heading: "تواصل معي",
    email: "راسلني بالإيميل",
    or: "أو ابعت رسالة واتساب",
    name: "الاسم بالكامل",
    phone: "رقم الهاتف",
    msg: "الرسالة",
    btn: "إرسال على واتساب",
    labels: { email: "الإيميل", phone: "الموبايل", github: "جيت هاب", linkedin: "لينكد إن", whatsapp: "واتساب" },
  },
};

const Contact = ({ lang }: { lang: Lang }) => {
  const t = copy[lang];
  const [form, setForm] = useState({ name: "", phone: "", msg: "" });

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      "*Mohamed Portfolio | New Message*%0A" +
      `الاسم: ${form.name}%0A` +
      `الهاتف: ${form.phone}%0A` +
      `الرسالة: ${form.msg}`;
    window.open(`https://wa.me/201228989799?text=${text}`, "_blank");
    setForm({ name: "", phone: "", msg: "" });
  };

  const field = "w-full rounded-md border border-line bg-white px-3 py-2.5 text-[15px] focus:border-accent";

  return (
    <section id="Contact" className="mx-auto max-w-5xl px-5 py-14 md:py-20 border-t border-line">
      <h2 className="text-2xl md:text-3xl font-bold mb-8">{t.heading}</h2>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <ul className="space-y-2 text-[15px]">
            <li>
              <a href={`mailto:${links.email}`} className="text-accent underline underline-offset-4 font-semibold">{links.email}</a>
            </li>
            <li><a href={`tel:${links.phone}`} dir="ltr" className="inline-block text-accent underline underline-offset-4">{links.phone}</a></li>
            <li><a href={links.github} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">github.com/MohamedIbrahem522</a></li>
            <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">linkedin.com/in/mohamed-ibrahem-eg</a></li>
            <li><a href="https://wa.me/201228989799" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">wa.me/201228989799</a></li>
          </ul>
          <a
            href={`mailto:${links.email}`}
            className="mt-6 inline-flex items-center rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-ink"
          >
            {t.email}
          </a>
        </div>

        <div>
          <p className="text-sm text-muted mb-4">{t.or}</p>
          <form onSubmit={send} className="space-y-4">
            <div>
              <label htmlFor="c-name" className="block text-sm text-muted mb-1.5">{t.name}</label>
              <input id="c-name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
            </div>
            <div>
              <label htmlFor="c-phone" className="block text-sm text-muted mb-1.5">{t.phone}</label>
              <input id="c-phone" type="tel" required dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={field} />
            </div>
            <div>
              <label htmlFor="c-msg" className="block text-sm text-muted mb-1.5">{t.msg}</label>
              <textarea id="c-msg" rows={3} required value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} className={field}></textarea>
            </div>
            <button type="submit" className="w-full rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-ink">
              {t.btn}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

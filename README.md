# Portfolio — Mohamed Ibrahem

My personal portfolio: an Arabic-first bilingual site built with Next.js and TypeScript, deployed on Vercel.

**Live:** https://my-portfolio-gamma-five-35.vercel.app/

![Projects section of the portfolio](docs/preview.png)

## What it is

A single page in five sections: hero, skills, experience, projects and contact. The page opens in English; the navbar switch flips the whole page to Arabic with a full RTL layout. The projects section shows screenshots of the live work, and the hero links the CV.

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- Tailwind CSS v4
- framer-motion, lucide-react and react-icons for the motion and the icons

## Where things live

| Section | File |
| --- | --- |
| Hero | `app/components/Hero.tsx` |
| Skills bar and skills | `app/components/SkillsBar.tsx`, `app/components/Skills.tsx` |
| Experience | `app/components/Experience.tsx` |
| Projects | `app/components/Projects.tsx` |
| Contact | `app/components/Contact.tsx` |
| Navbar and language switch | `app/components/Navbar.tsx` |

All the copy for both languages sits in `app/page.tsx`, which holds the chosen language and passes it down to the sections. Project screenshots are in `public/imges/`, and the CV is `public/CV.pdf`.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Deploy

Deployed on Vercel. `public/CV.pdf` is the CV the hero button downloads, and `app/icon.png` is the site icon.

Author: Mohamed Ibrahem - [GitHub](https://github.com/MohamedIbrahem522)

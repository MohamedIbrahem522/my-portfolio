import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

// إعداد خط كايرو
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cairo",
});

// بيانات الموقع (SEO)
const siteUrl = "https://my-portfolio-gamma-five-35.vercel.app";
const shareTitle = "Mohamed Ibrahem | Full-Stack Developer (React & Node.js)";
const shareDescription =
  "Portfolio of Mohamed Ibrahem, full-stack developer: React and Node.js web apps, REST APIs with Express and MongoDB, and a YOLOv8 real-time object detection project.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mohamed Ibrahem | Portfolio",
  description: "Full Stack Developer & AI & Computer Vision Explorer",
  icons: {
    icon: "/icon.png?v=1",
    shortcut: "/icon.png?v=1",
    apple: "/icon.png?v=1",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Mohamed Ibrahem",
    title: shareTitle,
    description: shareDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Mohamed Ibrahem — Full-Stack Developer (React & Node.js)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html 
      lang="en" 
      dir="ltr" 
      data-theme="dark"
      className={cairo.variable} 
      suppressHydrationWarning
    >
      <body
        className={`${cairo.className} font-cairo antialiased bg-[#020202] text-white min-h-screen relative`}
        suppressHydrationWarning
      >
        {/* يقرأ اختيار الزائر قبل أول رسم عشان مفيش وميض */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('theme')==='light'){document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`,
          }}
        />

        <main className="relative z-10 w-full">
          {children}
        </main>

        {/* سكريبت خلفية النقط */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
          (function() {
            function initParticles() {
              const oldCanvas = document.getElementById('glowParticles');
              if (oldCanvas) return;

              const canvas = document.createElement('canvas');
              canvas.id = 'glowParticles';
              canvas.className = 'fixed inset-0 -z-10 bg-[#020202]';
              canvas.style.pointerEvents = 'none';
              document.body.appendChild(canvas);

              const ctx = canvas.getContext('2d');
              let particles = [];
              
              function resize() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
              }
              window.addEventListener('resize', resize);
              resize();

              class Particle {
                constructor() {
                  this.x = Math.random() * canvas.width;
                  this.y = Math.random() * canvas.height;
                  this.size = Math.random() * 2 + 1.5;
                  this.vx = (Math.random() - 0.5) * 0.60; 
                  this.vy = (Math.random() - 0.5) * 0.60;
                  this.opacity = Math.random() * 0.5 + 0.2;
                }
                update() {
                  this.x += this.vx;
                  this.y += this.vy;
                  if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                  if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
                }
                draw() {
                  ctx.beginPath();
                  ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                  ctx.shadowBlur = 12;
                  ctx.shadowColor = "rgba(6, 182, 212, 0.6)"; 
                  ctx.fillStyle = "rgba(6, 182, 212, " + this.opacity + ")";
                  ctx.fill();
                  ctx.shadowBlur = 0;
                }
              }

              for (let i = 0; i < 110; i++) particles.push(new Particle());

              function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                particles.forEach(p => {
                  p.update();
                  p.draw();
                });
                requestAnimationFrame(animate);
              }
              animate();
            }

            // تشغيل السكريبت بعد ما الصفحة تحمل بالكامل
            if (document.readyState === 'complete') {
              initParticles();
            } else {
              window.addEventListener('load', initParticles);
            }
          })();
        `,
          }}
        />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

// إعداد خط كايرو
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cairo",
});

// بيانات الموقع (SEO)
const siteUrl = "https://my-portfolio-gamma-five-35.vercel.app";
const shareTitle = "Mohamed Ibrahem | Junior Backend / Full-Stack Developer (Node.js)";
const shareDescription =
  "Portfolio of Mohamed Ibrahem, junior backend and full-stack developer: Node.js, TypeScript, REST APIs and MongoDB, with a live client e-commerce store and a YOLOv8 object detection graduation project.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mohamed Ibrahem | Junior Backend / Full-Stack Developer",
  description: "Junior backend and full-stack developer: Node.js, TypeScript, REST APIs and MongoDB. Live projects include a client e-commerce store; graduation project in real-time object detection with YOLOv8.",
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
        alt: "Mohamed Ibrahem — Junior Backend / Full-Stack Developer (Node.js)",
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
      className={cairo.variable} 
      suppressHydrationWarning
    >
      <body
        className={`${cairo.className} font-cairo antialiased bg-paper text-ink min-h-screen`}
        suppressHydrationWarning
      >
        <main className="relative z-10 w-full">
          {children}
        </main>

      </body>
    </html>
  );
}

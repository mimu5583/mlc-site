// app/layout.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Noto_Sans } from "next/font/google";
import "./globals.css";
import Image from "next/image";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const noto = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400","600","700","800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MLC Training",
  description: "Skills to advance your career",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn">
      <body className={`${noto.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Header */}
        <header style={{ background: "#f8fafc", color: "#0b0b0b", borderBottom: "1px solid #e5e7eb" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", gap: 16 }}>
            <Link href="/" style={{ fontWeight: 800, fontSize: 22, letterSpacing: 0.2 }}><Image
                src="/mlclogo.png"
                alt="MLC Training"
                width={160}           
                height={40}
                priority
                style={{ height: 40, width: "auto" }}
            /></Link>
            <nav style={{ marginLeft: "auto", display: "flex", gap: 14, fontSize: 14 }}>
              <Link href="/courses">Сургалт</Link>
              <Link href="/articles">Мэдлэг</Link>
              <Link href="/about">Бидний Тухай</Link>
              <Link href="/contact" style={{ background: "#2563eb", padding: "6px 10px", borderRadius: 8 }}>Холбоо барих</Link>
            </nav>
          </div>
        </header>

        {children}

        {/* Footer */}
        <footer style={{ background: "#25408f", marginTop: 48, color: "#fff" }}>
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "28px 20px",
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: 24,
              alignItems: "start",
            }}
          >
            {/* Left: logo + nav */}
            <div>
              <a href="/" aria-label="MLC Training" style={{ display: "inline-flex", alignItems: "center" }}>
                <Image
                  src="/mlcLogoWhite.png"
                  alt="MLC Training"
                  width={180}
                  height={44}
                  style={{ height: 44, width: "auto" }}
                  priority
                />
              </a>

              <nav style={{ marginTop: 16, display: "grid", gap: 8, fontSize: 14 }}>
                <a href="/about" style={{ color: "#fff", textDecoration: "none" }}>Бидний тухай</a>
                <a href="/courses" style={{ color: "#fff", textDecoration: "none" }}>Сургалт</a>
                <a href="/articles" style={{ color: "#fff", textDecoration: "none" }}>Мэдлэг</a>
              </nav>
            </div>

            {/* Right: contact + socials */}
            <div style={{ display: "grid", gap: 8, fontSize: 14 }}>
              <div>
                <div style={{ opacity: 0.9 }}>Хаяг</div>
                <div style={{ opacity: 0.9 }}>Залуучууд зочид буудлын Д корпус</div>
              </div>
              <div>
                <div style={{ opacity: 0.9 }}>Тусламж</div>
                <a href="tel:+97600000000" style={{ color: "#fff", textDecoration: "none" }}>+976 7011-1839</a>
              </div>
              <div>
                <div style={{ opacity: 0.9 }}>Имэйл</div>
                <a href="mailto:info@mlc.mn" style={{ color: "#fff", textDecoration: "none" }}>info@mlc.mn</a>
              </div>

              <div style={{ marginTop: 8, display: "flex", gap: 10 }}>
                <a
                  href="https://www.facebook.com/MLCbusinessSchool"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  style={{ display: "inline-flex", alignItems: "center", justifyContent: "center",
                          width: 36, height: 36, borderRadius: 999, border: "1px solid rgba(255,255,255,.35)" }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff" aria-hidden="true">
                    <path d="M13 22v-9h3l1-4h-4V7c0-1.03.36-2 2-2h2V1h-3c-3.1 0-5 1.82-5 5v3H6v4h3v9h4z"/>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/mlc_business_school/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  style={{ display: "inline-flex", alignItems: "center", justifyContent: "center",
                          width: 36, height: 36, borderRadius: 999, border: "1px solid rgba(255,255,255,.35)" }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff" aria-hidden="true">
                    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2.2A2.8 2.8 0 1 0 12 16.8 2.8 2.8 0 0 0 12 9.2zm5.6-1.4a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@mlcbusinessschoolllc8227"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: 36, height: 36, borderRadius: 999, border: "1px solid rgba(255,255,255,.35)"
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff" aria-hidden="true">
                    <path d="M23.5 6.2a4 4 0 0 0-2.8-2.8C18.8 3 12 3 12 3s-6.8 0-8.7.4A4 4 0 0 0 .5 6.2 41 41 0 0 0 0 12a41 41 0 0 0 .5 5.8 4 4 0 0 0 2.8 2.8C3.2 20.9 12 20.9 12 20.9s6.8 0 8.7-.4a4 4 0 0 0 2.8-2.8A41 41 0 0 0 24 12a41 41 0 0 0-.5-5.8ZM9.7 15.5V8.5l6.3 3.5-6.3 3.5Z"/>
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/mlctrainingmn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  style={{ display: "inline-flex", alignItems: "center", justifyContent: "center",
                          width: 36, height: 36, borderRadius: 999, border: "1px solid rgba(255,255,255,.35)" }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff" aria-hidden="true">
                    <path d="M6 6a2 2 0 1 1 .001-4.001A2 2 0 0 1 6 6zM4 8h4v12H4zM14.5 8c-2.5 0-4.5 1.5-4.5 4.3V20h4v-6c0-1.3.8-2.2 2-2.2s2 1 2 2.2V20h4v-7c0-3.3-2.2-5-5.5-5z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,.18)" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "12px 20px", fontSize: 12, opacity: 0.9 }}>
              © {new Date().getFullYear()} MLC LLC. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

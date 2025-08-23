import type { Metadata } from "next";
import { Geist, Geist_Mono, Russo_One } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const russoOne  = Russo_One({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-display" });

export const metadata: Metadata = {
  title: "Registro de Marca",
  description: "CRUD de marcas (prueba técnica)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
                  (function () {
                    try {
                      var saved = localStorage.getItem('theme');
                      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                      var useDark = saved ? (saved === 'dark') : prefersDark;
                      var html = document.documentElement;
                      html.classList.toggle('dark', useDark);
                      html.style.colorScheme = useDark ? 'dark' : 'light';
                    } catch (_) {}
                  })();
              `,
          }}
        />
      </head>
      <body
        className={[
          geistSans.variable,
          geistMono.variable,
          russoOne.variable,
          "antialiased",
          "min-h-screen",
          "bg-[var(--muted-surface)]",
          "text-[var(--foreground)]",
          "transition-colors duration-200",
        ].join(" ")}
      >
        {children}
      </body>
    </html>
  );
}

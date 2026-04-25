import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flisol.unvime.edu.ar"),
  title: {
    default: "FLISoL UNViMe 2026 · Software Libre. Para todos.",
    template: "%s · FLISoL UNViMe 2026",
  },
  description:
    "Festival Latinoamericano de Instalación de Software Libre — Edición Universidad Nacional de Villa Mercedes. Sábado 25 de abril de 2026, de 9 a 18 hs en Villa Mercedes, San Luis. Entrada libre y gratuita.",
  keywords: [
    "FLISoL",
    "Software Libre",
    "Open Source",
    "UNViMe",
    "Villa Mercedes",
    "San Luis",
    "Argentina",
    "Linux",
    "IA",
    "Python",
    "Rust",
    "Docker",
  ],
  authors: [{ name: "FLISoL UNViMe" }],
  creator: "FLISoL UNViMe",
  publisher: "Universidad Nacional de Villa Mercedes",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: "FLISoL UNViMe 2026",
    title: "FLISoL UNViMe 2026 · Software Libre. Para todos.",
    description:
      "Festival Latinoamericano de Instalación de Software Libre — Edición Universidad Nacional de Villa Mercedes. Sábado 25 de abril de 2026. Entrada libre y gratuita.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "FLISoL UNViMe 2026 — Festival Latinoamericano de Instalación de Software Libre",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FLISoL UNViMe 2026 · Software Libre. Para todos.",
    description:
      "Festival Latinoamericano de Instalación de Software Libre — Edición Universidad Nacional de Villa Mercedes. Sábado 25 de abril de 2026.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#050507" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || theme === 'light') {
                    document.documentElement.setAttribute('data-theme', theme);
                  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}

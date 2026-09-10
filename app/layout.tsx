import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { PassageProvider } from "@/components/passage";
import "./globals.css";

const manrope = localFont({
  src: [
    {
      path: "../public/fonts/manrope-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/manrope-semibold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = localFont({
  src: [
    {
      path: "../public/fonts/cormorant-medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/cormorant-italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const japanese = localFont({
  src: "../public/fonts/noto-serif-jp-subset.ttf",
  variable: "--font-jp",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "Гето — Закрытый круг", template: "%s · Гето" },
  description:
    "Не каждый достоин войти. Личное пространство Сугуру Гето. Для тех, кто видит больше.",
  applicationName: "Закрытый круг",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#08070a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${cormorant.variable} ${japanese.variable}`}
    >
      <body>
        <PassageProvider>{children}</PassageProvider>
      </body>
    </html>
  );
}

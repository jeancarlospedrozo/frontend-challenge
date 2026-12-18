import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Giunti Psychometrics Italia – Test psicologici e formazione",
  description:
    "Catalogo di test psicologici validati e corsi di formazione per psicologi, scuole e organizzazioni.",
};

export const viewport: Viewport = {
  themeColor: "#1B4F8A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

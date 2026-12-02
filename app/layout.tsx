import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { FONTS_HREF, LAYOUT, METADATA } from "@/data/data";

export const metadata: Metadata = METADATA;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={LAYOUT.htmlLang} suppressHydrationWarning className={LAYOUT.htmlClass}>
      <body className={LAYOUT.bodyClass}>
        <link rel="stylesheet" href={FONTS_HREF} precedence="default" />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1 pt-[76px] xl:pt-[88px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

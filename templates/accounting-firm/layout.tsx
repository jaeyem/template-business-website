import type { ReactNode } from "react";
import { Newsreader, Public_Sans } from "next/font/google";
import { TemplateDocument } from "@/lib/kit/TemplateDocument";
import meta from "./template";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import "./styles.css";

const serif = Newsreader({ subsets: ["latin"], display: "swap", variable: "--font-serif" });
const sans = Public_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <TemplateDocument meta={meta} className={`${serif.variable} ${sans.variable}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </TemplateDocument>
  );
}

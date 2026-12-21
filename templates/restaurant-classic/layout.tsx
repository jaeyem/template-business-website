import type { ReactNode } from "react";
import { Albert_Sans, Caprasimo } from "next/font/google";
import { TemplateDocument } from "@/lib/kit/TemplateDocument";
import meta from "./template";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import "./styles.css";

const display = Caprasimo({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-display" });
const text = Albert_Sans({ subsets: ["latin"], display: "swap", variable: "--font-text" });

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <TemplateDocument meta={meta} className={`${display.variable} ${text.variable}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </TemplateDocument>
  );
}

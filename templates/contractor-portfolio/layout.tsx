import type { ReactNode } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { TemplateDocument } from "@/lib/kit/TemplateDocument";
import meta from "./template";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import "./styles.css";

const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], display: "swap", variable: "--font-cond" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "600"], display: "swap", variable: "--font-body" });

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <TemplateDocument meta={meta} className={`${cond.variable} ${body.variable}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </TemplateDocument>
  );
}

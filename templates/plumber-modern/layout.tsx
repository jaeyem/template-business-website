import type { ReactNode } from "react";
import { Archivo } from "next/font/google";
import { TemplateDocument } from "@/lib/kit/TemplateDocument";
import meta from "./template";
import { Header } from "./components/Header";
import { CallBar, Footer } from "./components/Footer";
import "./styles.css";

const archivo = Archivo({ subsets: ["latin"], display: "swap", axes: ["wdth"], variable: "--font-archivo" });

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <TemplateDocument meta={meta} className={archivo.variable}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      <CallBar />
    </TemplateDocument>
  );
}

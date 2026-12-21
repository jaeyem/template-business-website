import type { ReactNode } from "react";
import { Bodoni_Moda, Jost } from "next/font/google";
import { TemplateDocument } from "@/lib/kit/TemplateDocument";
import meta from "./template";
import "./styles.css";

const display = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], display: "swap", variable: "--font-bodoni" });
const text = Jost({ subsets: ["latin"], display: "swap", variable: "--font-jost" });

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <TemplateDocument meta={meta} className={`${display.variable} ${text.variable}`}>
      {children}
    </TemplateDocument>
  );
}

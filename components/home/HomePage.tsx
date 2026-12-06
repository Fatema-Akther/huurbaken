
"use client";

import { useState } from "react";
import { Language } from "@/types";
import { translations } from "@/data/translations";

import Navbar from "./Navbar";
import Hero from "./Hero";
import HowItWorks from "./HowItWorks";
import WhyUs from "./WhyUs";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";

export default function HomePage() {
  const [lang, setLang] = useState<Language>("en");

  const t = translations[lang];

  return (
    <main className="min-h-screen bg-[#F7F6F1] text-[#203B32]">
      <Navbar lang={lang} setLang={setLang} t={t} />

      <Hero t={t} />

      <HowItWorks t={t} />

      <WhyUs t={t} />

      <About t={t} />

     <Contact lang={lang} />

      <Footer t={t} />
    </main>
  );
}

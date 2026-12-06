
import { ArrowRight, ShieldCheck } from "lucide-react";
import { HomeContent } from "@/types";

export default function Hero({ t }: { t: HomeContent }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
      <div>
        <div className="mb-7 flex items-center gap-3">
          <span className="h-px w-10 bg-[#B28A52]" />
          <span className="text-xs font-semibold tracking-[0.22em] text-[#A27C48]">{t.tag}</span>
        </div>

        <h1 className="max-w-xl text-5xl leading-[1.12] tracking-tight sm:text-6xl lg:text-[68px]">
          {t.title}
        </h1>

        <p className="mt-7 max-w-lg text-base leading-8 text-[#69766E]">
          {t.desc}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a href="#contact" className="bg-[#203B32] px-7 py-4 text-sm text-white hover:bg-[#34584A]">
            {t.cta} <ArrowRight className="ml-3 inline" size={16} />
          </a>
          <a href="#how-it-works" className="text-sm underline underline-offset-4">
            {t.secondary}
          </a>
        </div>

        <div className="mt-12 flex items-center gap-3 border-t border-[#203B32]/10 pt-7">
          <ShieldCheck className="text-[#B28A52]" size={23} />
          <span className="text-sm text-[#69766E]">{t.trust}</span>
        </div>
      </div>

      <div className="relative">
        <div
          className="min-h-[430px] bg-cover bg-center sm:min-h-[550px]"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85')",
          }}
        />
        <div className="absolute -bottom-5 -left-3 bg-[#E7E9DF] p-6 sm:-left-8 sm:p-8">
          <p className="max-w-[190px] text-lg leading-snug">{t.trust}</p>
        </div>
      </div>
    </section>
  );
}

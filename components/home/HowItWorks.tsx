
import { HomeContent } from "@/types";

export default function HowItWorks({ t }: { t: HomeContent }) {
  return (
    <section id="how-it-works" className="bg-[#EAECE5] px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#A27C48]">{t.section}</p>
          <h2 className="text-4xl leading-tight sm:text-5xl">{t.heading}</h2>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {t.steps.map(([number, title, description]) => (
            <div key={number} className="border-t border-[#203B32]/20 pt-7">
              <span className="text-sm text-[#B28A52]">{number}</span>
              <h3 className="mt-7 text-2xl">{title}</h3>
              <p className="mt-4 leading-7 text-[#69766E]">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

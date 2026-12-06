
import { Check, Clock3, Handshake } from "lucide-react";
import { HomeContent } from "@/types";

const icons = [Handshake, Check, Clock3];

export default function WhyUs({ t }: { t: HomeContent }) {
  return (
    <section id="why-us" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="grid gap-14 md:grid-cols-2">
        <div>
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#A27C48]">{t.why}</p>
          <h2 className="max-w-md text-4xl leading-tight sm:text-5xl">{t.whyTitle}</h2>
        </div>

        <div className="space-y-8">
          {t.benefits.map(([title, description], i) => {
            const Icon = icons[i];

            return (
              <div key={title} className="flex gap-5 border-b border-[#203B32]/10 pb-7">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EAECE5]">
                  <Icon />
                </div>
                <div>
                  <h3 className="text-xl">{title}</h3>
                  <p className="mt-2 leading-7 text-[#69766E]">{description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

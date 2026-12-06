
import { HomeContent } from "@/types";

export default function About({ t }: { t: HomeContent }) {
  return (
    <section id="about" className="bg-[#203B32] px-6 py-20 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.2em] text-[#D4B98C]">HUURBAKEN</p>
        <h2 className="mt-5 max-w-2xl text-4xl leading-tight sm:text-5xl">
          {t.trust}
        </h2>
        <p className="mt-6 max-w-xl leading-8 text-white/65">{t.desc}</p>
      </div>
    </section>
  );
}

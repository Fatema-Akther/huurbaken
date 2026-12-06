
import { ArrowRight, Menu, X } from "lucide-react";
import { Language, HomeContent } from "@/types";

type Props = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: HomeContent;
};

export default function Navbar({ lang, setLang, t }: Props) {
  return (
    <header className="relative z-20 border-b border-[#203B32]/10 bg-[#F7F6F1]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
       <a href="#" aria-label="Huurbaken home">
  <img
    src="/logo.svg"
    alt="Huurbaken"
    className="h-12 w-auto"
  />
</a>

        <nav className="hidden items-center gap-9 md:flex">
          {t.nav.map((item, i) => (
            <a
              key={item}
              href={["#how-it-works", "#why-us", "#about"][i]}
              className="text-sm text-[#52635B] hover:text-[#B28A52]"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <div className="flex gap-2 text-sm">
            <button onClick={() => setLang("en")} className={lang === "en" ? "font-bold" : "text-gray-400"}>EN</button>
            <button onClick={() => setLang("nl")} className={lang === "nl" ? "font-bold" : "text-gray-400"}>NL</button>
          </div>

          <a href="#contact" className="bg-[#203B32] px-5 py-3 text-sm text-white hover:bg-[#34584A]">
            {t.contact} <ArrowRight className="ml-2 inline" size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}

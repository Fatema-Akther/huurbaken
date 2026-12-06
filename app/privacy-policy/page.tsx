
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useSearchParams } from "next/navigation";

function PrivacyPolicyContent() {
  const searchParams = useSearchParams();

  const [lang, setLang] = useState<"en" | "nl">("en");

  useEffect(() => {
    const selectedLang = searchParams.get("lang");

    if (selectedLang === "nl" || selectedLang === "en") {
      setLang(selectedLang);
    }
  }, [searchParams]);

  const isDutch = lang === "nl";



  

  return (
    <main className="min-h-screen bg-[#F7F6F1] text-[#203B32]">

      {/* NAVBAR */}
      <header className="border-b border-[#203B32]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="text-2xl font-bold tracking-[0.13em]">
            HUUR<span className="font-light">BAKEN</span>
          </Link>

          <div className="flex items-center gap-4 text-sm">
            <button
              onClick={() => setLang("en")}
              className={lang === "en" ? "font-bold" : "text-gray-400"}
            >
              EN
            </button>

            <button
              onClick={() => setLang("nl")}
              className={lang === "nl" ? "font-bold" : "text-gray-400"}
            >
              NL
            </button>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-4xl px-6 py-16 lg:py-24">

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-[#69766E] hover:text-[#B28A52]"
        >
          <ArrowLeft size={16} />
          {isDutch ? "Terug naar home" : "Back to home"}
        </Link>

        <div className="mb-8 flex h-14 w-14 items-center justify-center bg-[#EAECE5]">
          <ShieldCheck size={28} />
        </div>

        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#A27C48]">
          HUURBAKEN
        </p>

        <h1 className="mb-6 text-4xl sm:text-5xl">
          {isDutch ? "Privacyverklaring" : "Privacy Policy"}
        </h1>

        <p className="mb-12 leading-8 text-[#69766E]">
          {isDutch
            ? "Bij Huurbaken hechten we veel waarde aan uw privacy. In deze verklaring leggen we uit welke persoonsgegevens we verzamelen, waarom we deze gebruiken en hoe we ermee omgaan."
            : "At Huurbaken, we value your privacy. This policy explains what personal information we collect, why we use it and how we handle it."}
        </p>

        <div className="space-y-10">

          <article>
            <h2 className="mb-3 text-2xl">
              {isDutch ? "1. Gegevens die we verzamelen" : "1. Information We Collect"}
            </h2>
            <p className="leading-8 text-[#69766E]">
              {isDutch
                ? "Wanneer u ons contactformulier invult, kunnen we uw naam, e-mailadres, telefoonnummer, adres van de woning, type woning en eventuele aanvullende informatie verzamelen."
                : "When you submit our contact form, we may collect your name, email address, phone number, property address, property type and any additional information you choose to provide."}
            </p>
          </article>

          <article>
            <h2 className="mb-3 text-2xl">
              {isDutch ? "2. Hoe we uw gegevens gebruiken" : "2. How We Use Your Information"}
            </h2>
            <p className="leading-8 text-[#69766E]">
              {isDutch
                ? "We gebruiken uw gegevens om uw aanvraag te beoordelen, contact met u op te nemen, uw vragen te beantwoorden en onze dienstverlening te verbeteren."
                : "We use your information to review your inquiry, contact you, respond to your questions and improve our services."}
            </p>
          </article>

          <article>
            <h2 className="mb-3 text-2xl">
              {isDutch ? "3. Delen van gegevens" : "3. Sharing Information"}
            </h2>
            <p className="leading-8 text-[#69766E]">
              {isDutch
                ? "We verkopen uw persoonsgegevens niet. We kunnen gebruikmaken van dienstverleners die nodig zijn om onze website en contactformulieren te laten functioneren. Deze partijen verwerken gegevens volgens hun toepasselijke voorwaarden en privacybeleid."
                : "We do not sell your personal information. We may use service providers necessary to operate our website and contact forms. These providers process information subject to their applicable terms and privacy policies."}
            </p>
          </article>

          <article>
            <h2 className="mb-3 text-2xl">
              {isDutch ? "4. Bewaartermijn" : "4. Data Retention"}
            </h2>
            <p className="leading-8 text-[#69766E]">
              {isDutch
                ? "We bewaren persoonsgegevens alleen zolang dat nodig is voor het doel waarvoor ze zijn verzameld, tenzij een langere bewaartermijn wettelijk verplicht is."
                : "We retain personal information only for as long as necessary for the purpose for which it was collected, unless a longer retention period is required by law."}
            </p>
          </article>

          <article>
            <h2 className="mb-3 text-2xl">
              {isDutch ? "5. Uw privacyrechten" : "5. Your Privacy Rights"}
            </h2>
            <p className="leading-8 text-[#69766E]">
              {isDutch
                ? "Afhankelijk van de toepasselijke wetgeving kunt u recht hebben op inzage, correctie, verwijdering of beperking van de verwerking van uw persoonsgegevens. U kunt ook bezwaar maken tegen bepaalde verwerkingen."
                : "Depending on applicable law, you may have the right to access, correct, delete or restrict the processing of your personal information. You may also have the right to object to certain processing activities."}
            </p>
          </article>

          <article>
            <h2 className="mb-3 text-2xl">
              {isDutch ? "6. Cookies" : "6. Cookies"}
            </h2>
            <p className="leading-8 text-[#69766E]">
              {isDutch
                ? "Onze website kan technisch noodzakelijke cookies gebruiken om goed te functioneren. Als we aanvullende cookies of analysetools gebruiken, zullen we waar nodig passende informatie en toestemmingsmogelijkheden bieden."
                : "Our website may use technically necessary cookies to function properly. If we use additional cookies or analytics tools, we will provide appropriate information and consent options where required."}
            </p>
          </article>

          <article>
            <h2 className="mb-3 text-2xl">
              {isDutch ? "7. Contact" : "7. Contact"}
            </h2>
            <p className="leading-8 text-[#69766E]">
              {isDutch
                ? "Heeft u vragen over deze privacyverklaring of over uw persoonsgegevens? Neem dan contact met ons op via:"
                : "If you have questions about this privacy policy or your personal information, you can contact us at:"}
            </p>

            <a
              href="mailto:suma007890@gmail.com"
              className="mt-4 inline-block font-medium text-[#A27C48] underline underline-offset-4"
            >
              suma007890@gmail.com
            </a>
          </article>

        </div>

        <div className="mt-16 border-t border-[#203B32]/10 pt-8">
          <p className="text-sm text-[#69766E]">
            {isDutch
              ? "Deze privacyverklaring is een concept en moet vóór publicatie worden gecontroleerd en aangepast aan de werkelijke bedrijfsgegevens en gegevensverwerkingspraktijken."
              : "This privacy policy is a draft and must be reviewed and adapted to the actual company details and data processing practices before publication."}
          </p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#192E27] px-6 py-8 text-center text-sm text-white/60">
        © 2026 Huurbaken. All rights reserved.
      </footer>

    </main>
  );
}

export default function PrivacyPolicy() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F6F1]" />}>
      <PrivacyPolicyContent />
    </Suspense>
  );
}

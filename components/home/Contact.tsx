
"use client";

import { useState, FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Language } from "@/types";
import Link from "next/link";

type Props = {
  lang: Language;
};

export default function Contact({ lang }: Props) {
  const isDutch = lang === "nl";

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xdezopkn", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setSuccess(true);
      form.reset();
    } catch {
      setError(
        isDutch
          ? "Er is iets misgegaan. Probeer het opnieuw."
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="bg-[#EAECE5] px-6 py-24 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div>
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#A27C48]">
            {isDutch ? "LATEN WE PRATEN" : "LET'S TALK"}
          </p>

          <h2 className="max-w-xl text-4xl leading-tight sm:text-5xl">
            {isDutch
              ? "Overweegt u uw verhuurde woning te verkopen?"
              : "Considering selling your rented property?"}
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-[#69766E]">
            {isDutch
              ? "Vertel ons meer over uw woning. Ons team neemt persoonlijk contact met u op om uw mogelijkheden te bespreken."
              : "Tell us a little about your property. Our team will personally contact you to discuss your options."}
          </p>

          <div className="mt-10 border-l-2 border-[#B28A52] pl-5">
            <p className="text-lg">
              {isDutch
                ? "Een persoonlijk gesprek. Zonder verplichtingen."
                : "A personal conversation. Without obligation."}
            </p>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="bg-[#F7F6F1] p-6 sm:p-9">

          <h3 className="mb-2 text-2xl">
            {isDutch ? "Vertel ons over uw woning" : "Tell us about your property"}
          </h3>

          <p className="mb-8 text-sm text-[#69766E]">
            {isDutch
              ? "Velden met * zijn verplicht."
              : "Fields marked with * are required."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* HONEYPOT */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />

            <div>
              <label className="mb-2 block text-sm font-medium">
                {isDutch ? "Volledige naam *" : "Full name *"}
              </label>
              <input
                type="text"
                name="name"
                required
                minLength={2}
                autoComplete="name"
                placeholder={isDutch ? "Uw naam" : "Your full name"}
                className="w-full border border-[#203B32]/15 bg-white px-4 py-3 outline-none transition focus:border-[#203B32]"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="your@email.com"
                  className="w-full border border-[#203B32]/15 bg-white px-4 py-3 outline-none focus:border-[#203B32]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  {isDutch ? "Telefoonnummer" : "Phone number"}
                </label>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+31 6 12345678"
                  className="w-full border border-[#203B32]/15 bg-white px-4 py-3 outline-none focus:border-[#203B32]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {isDutch ? "Adres van de woning *" : "Property address *"}
              </label>
              <input
                type="text"
                name="property_address"
                required
                autoComplete="street-address"
                placeholder={
                  isDutch
                    ? "Straat, stad en postcode"
                    : "Street, city and postal code"
                }
                className="w-full border border-[#203B32]/15 bg-white px-4 py-3 outline-none focus:border-[#203B32]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {isDutch ? "Type woning *" : "Property type *"}
              </label>
              <select
                name="property_type"
                required
                defaultValue=""
                className="w-full border border-[#203B32]/15 bg-white px-4 py-3 outline-none focus:border-[#203B32]"
              >
                <option value="" disabled>
                  {isDutch ? "Selecteer type woning" : "Select property type"}
                </option>
                <option value="Apartment">
                  {isDutch ? "Appartement" : "Apartment"}
                </option>
                <option value="House">
                  {isDutch ? "Woonhuis" : "House"}
                </option>
                <option value="Residential building">
                  {isDutch ? "Appartementencomplex" : "Residential building"}
                </option>
                <option value="Commercial property">
                  {isDutch ? "Commercieel vastgoed" : "Commercial property"}
                </option>
                <option value="Other">
                  {isDutch ? "Anders" : "Other"}
                </option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {isDutch ? "Aanvullende informatie" : "Additional information"}
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder={
                  isDutch
                    ? "Vertel ons meer over uw woning..."
                    : "Tell us more about your property..."
                }
                className="w-full resize-y border border-[#203B32]/15 bg-white px-4 py-3 outline-none focus:border-[#203B32]"
              />
            </div>

            <input
              type="hidden"
              name="language"
              value={lang}
            />

           
<label className="flex items-start gap-3 text-sm leading-6 text-[#69766E]">
  <input
    type="checkbox"
    name="privacy_consent"
    value="accepted"
    required
    className="mt-1 accent-[#203B32]"
  />

  <span>
    {isDutch ? "Ik ga akkoord met het " : "I agree to the "}

    <Link
      href={`/privacy-policy?lang=${lang}`}
  target="_blank"
      className="font-medium text-[#203B32] underline underline-offset-4 hover:text-[#B28A52]"
    >
      {isDutch ? "privacybeleid" : "Privacy Policy"}
    </Link>

    {isDutch
      ? " en geef toestemming om contact met mij op te nemen."
      : " and consent to being contacted about my property."}
  </span>
</label>


            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}

            {success && (
              <div role="status" className="flex items-center gap-2 bg-[#E7E9DF] p-4 text-sm text-[#203B32]">
                <CheckCircle2 size={20} />
                {isDutch
                  ? "Bedankt! Uw aanvraag is verzonden."
                  : "Thank you! Your inquiry has been submitted."}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center bg-[#203B32] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#34584A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? isDutch
                  ? "Verzenden..."
                  : "Submitting..."
                : isDutch
                  ? "Verstuur uw gegevens"
                  : "Submit property details"}

              {loading ? (
                <Loader2 className="ml-3 animate-spin" size={17} />
              ) : (
                <ArrowRight className="ml-3" size={17} />
              )}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}


import Link from "next/link";
import { HomeContent } from "@/types";

export default function Footer({ t }: { t: HomeContent }) {
  return (
    <footer className="bg-[#192E27] px-6 py-10 text-white lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row">

        <div>
          <Link href="/" className="text-xl font-bold tracking-[0.13em]">
            HUURBAKEN
          </Link>

          <p className="mt-3 text-sm text-white/55">
            {t.footer}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <Link
            href="/privacy-policy"
            className="text-sm text-white/60 transition hover:text-white"
          >
            {t.nav[0] === "Hoe het werkt"
              ? "Privacybeleid"
              : "Privacy Policy"}
          </Link>

          <p className="text-xs text-white/50">
            © 2026 Huurbaken. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

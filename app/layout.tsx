
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://huurbaken.vercel.app"),

  title: {
    default: "Huurbaken | Sell Your Rented Property",
    template: "%s | Huurbaken",
  },

  description:
    "Thinking about selling your rented property in Germany? Huurbaken offers a direct, personal and transparent approach to property sales.",

  keywords: [
    "sell rented property",
    "property buyers Germany",
    "rental property sale",
    "sell apartment building",
    "Huurbaken",
  ],

  applicationName: "Huurbaken",

  openGraph: {
    title: "Huurbaken | Sell Your Rented Property",
    description:
      "A straightforward and personal way to sell your rented property.",
    siteName: "Huurbaken",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}

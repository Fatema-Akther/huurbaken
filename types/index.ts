
export type Language = "en" | "nl";

export type HomeContent = {
  nav: string[];
  contact: string;
  tag: string;
  title: string;
  desc: string;
  cta: string;
  secondary: string;
  trust: string;
  section: string;
  heading: string;
  steps: [string, string, string][];
  why: string;
  whyTitle: string;
  benefits: [string, string][];
  finalTitle: string;
  finalDesc: string;
  finalCta: string;
  footer: string;
};

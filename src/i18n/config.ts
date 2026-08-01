export const locales = ["en", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function localePath(locale: Locale, path = "/"): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    links: { href: string; label: string }[];
    langLabel: string;
    getStarted: string;
  };
  hero: {
    eyebrow: string;
    headlineLead: string;
    headlineAccent: string;
    headlineTail: string;
    subhead: string;
    scrollCue: string;
    exploreLink: string;
  };
  valueProp: {
    eyebrow: string;
    headline: string;
    statement: string;
    points: { n: string; title: string; body: string }[];
  };
  howItWorks: {
    eyebrow: string;
    headline: string;
    intro: string;
    steps: { n: string; title: string; body: string }[];
  };
  industries: {
    eyebrow: string;
    headline: string;
    intro: string;
    primary: string;
    secondary: string[];
    closing: string;
  };
  trust: {
    eyebrow: string;
    headline: string;
    intro: string;
    stats: { value: string; label: string }[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    subhead: string;
    form: {
      name: string;
      email: string;
      company: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      success: string;
    };
    directLabel: string;
    email: string;
    phoneLabel: string;
    phone: string;
    locationLabel: string;
    location: string;
  };
  footer: {
    tagline: string;
    legal: string;
    backToTop: string;
  };
}

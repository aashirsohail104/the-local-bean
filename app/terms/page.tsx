import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return <main id="content" className="px-6 pb-24 pt-40 md:px-10 md:pt-56 lg:px-20"><article className="mx-auto max-w-3xl"><p className="text-xs uppercase tracking-[0.24em] text-accent">The Local Bean</p><h1 className="mt-6 font-serif text-6xl tracking-[-0.05em] md:text-8xl">The small print.</h1><p className="mt-10 text-lg leading-8 text-muted">Our coffee, stories, and services are offered with care. Please get in touch if you need help with anything you find here.</p></article></main>;
}

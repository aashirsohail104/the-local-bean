import type { Metadata } from "next";
import Link from "next/link";

import AboutHeroVideo from "@/components/about/AboutHeroVideo";

export const metadata: Metadata = { title: "Our story", description: "The people, places, and pace behind The Local Bean." };

export default function AboutPage() {
  return (
    <main id="content" className="relative px-6 pb-24 pt-40 md:px-10 md:pb-40 md:pt-56 lg:px-20">
      <AboutHeroVideo />
      <div className="relative z-10">
        <article className="mx-auto max-w-content">
        <header className="grid gap-8 border-b border-line pb-20 md:grid-cols-[1fr_2fr] md:pb-32"><p className="text-xs uppercase tracking-eyebrow text-accent">The Local Bean · Est. here</p><h1 className="font-serif text-[clamp(56px,9vw,128px)] leading-[0.88] tracking-[-0.06em]">Where the good mornings begin.</h1></header>
        <div className="grid gap-12 py-20 md:grid-cols-[1fr_2fr] md:py-32"><p className="text-sm text-muted">Our philosophy</p><div className="max-w-2xl space-y-8 text-lg leading-9 text-muted md:text-xl md:leading-10"><p className="font-serif text-3xl leading-tight text-foreground md:text-5xl">We built a roastery around one simple thought: remarkable coffee should still feel close to home.</p><p>Our beans travel far, but never anonymously. We choose traceable lots from growers whose craft we know, then roast each one in measured batches a few streets from where it will be brewed.</p><p>That smaller rhythm lets us listen. To the season. To the bean. To the quiet changes that separate a good cup from one you remember.</p></div></div>
        <aside className="flex flex-col gap-8 border-t border-line pt-16 md:flex-row md:items-end md:justify-between"><h2 className="max-w-2xl font-serif text-4xl tracking-[-0.04em] md:text-6xl">Coffee with a clear origin and a local finish.</h2><Link href="/contact" className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-full bg-accent px-7 text-sm font-semibold text-accent-ink transition-transform duration-300 ease-signature hover:-translate-y-1 focus-visible:-translate-y-1">Come say hello</Link></aside>
        </article>
      </div>
    </main>
  );
}

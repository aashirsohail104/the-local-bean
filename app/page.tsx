import Link from "next/link";
import Hero from "@/app/components/hero/Hero";
import Showcase from "@/app/components/showcase/Showcase";
import StoryVideo from "@/app/components/story/StoryVideo";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <main id="content">
      <Hero />
      <Showcase products={products} />
      <section className="deferred-section mx-auto grid max-w-site gap-8 px-6 py-24 md:grid-cols-2 md:px-10 md:py-40 lg:px-20" aria-labelledby="story-title">
        <div className="flex min-h-0 flex-col">
          <p className="text-xs uppercase tracking-eyebrow text-accent">Our beginning</p>
          <div className="mt-12 flex-1 md:mt-16"><StoryVideo /></div>
        </div>
        <div>
          <h2 id="story-title" className="max-w-2xl font-serif text-4xl leading-[1.08] tracking-[-0.04em] md:text-6xl">Coffee tastes better when you know where it came from.</h2>
          <p className="mt-8 max-w-xl text-base leading-8 text-muted">We roast close to home, in small runs, with direct relationships and an obsessive respect for the bean.</p>
          <Link className="mt-8 inline-flex border-b border-accent pb-2 text-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 focus-visible:translate-x-1" href="/about">Read our story <span aria-hidden="true" className="ml-3">↗</span></Link>
        </div>
      </section>
    </main>
  );
}

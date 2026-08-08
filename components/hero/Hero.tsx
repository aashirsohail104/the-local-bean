import Link from "next/link";
import HeroMedia from "./HeroMedia";

export default function Hero() {
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden px-6 pb-16 pt-32 md:px-10 md:pb-20 lg:px-20" aria-labelledby="hero-title" data-pattern-source="21st-cinematic-product-scroll">
      <div className="absolute inset-0" aria-hidden="true"><HeroMedia /></div>
      <div className="hero-scrim absolute inset-0 z-[2]" aria-hidden="true" />
      <div className="relative z-10 max-w-hero">
        <div className="mb-6 flex items-center gap-4 text-xs font-medium uppercase tracking-eyebrow text-accent"><span>01 / 04</span><span className="h-px w-12 bg-accent" aria-hidden="true" /><span>Roasted here</span></div>
        <h1 id="hero-title" className="font-serif text-display leading-[0.84] tracking-display">Small-batch coffee.<br/><em className="font-normal text-muted">Big sense of place.</em></h1>
        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center">
          <p className="max-w-md text-base leading-7 text-muted">Locally roasted in considered batches for a cup that feels quietly luxurious.</p>
          <div className="transition-transform duration-300 ease-signature hover:translate-x-1 focus-within:translate-x-1">
            <Link className="group inline-flex min-h-14 items-center rounded-full bg-accent px-7 text-sm font-semibold text-accent-ink outline-offset-4" href="/contact">Shop the roast <span className="ml-5 transition-transform duration-300 ease-signature group-hover:translate-x-1" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
      <p className="absolute bottom-6 right-6 z-10 hidden max-w-xs text-right text-[10px] uppercase tracking-[0.22em] text-muted md:block">Ethiopia · Colombia · Rwanda · Brazil</p>
    </section>
  );
}

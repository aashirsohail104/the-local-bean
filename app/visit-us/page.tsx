import type { Metadata } from "next";

import VisitBackground from "@/components/visit/VisitBackground";
import ContactForm from "@/components/contact/ContactForm";
import { submitContact } from "@/app/actions/contact";

export const metadata: Metadata = {
  title: "Visit us",
  description: "Locations, hours, and booking at The Local Bean.",
};

const glassCardClass =
  "bg-[#12131a]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl";

const locations = [
  {
    eyebrow: "Cafés & Hours",
    title: "Find a cup near you.",
    items: [
      { label: "Downtown", value: "18 Market Lane" },
      { label: "Hours", value: "Mon – Sat · 7am – 3pm" },
      { label: "Nearest", value: "Two stops on the blue line" },
    ],
  },
  {
    eyebrow: "Visit the Roastery",
    title: "Watch the batch go round.",
    items: [
      { label: "Address", value: "12 Foundry Row" },
      { label: "Tasting", value: "Open daily · 9am – 2pm" },
      { label: "Tour", value: "Weekends, on the hour" },
    ],
  },
  {
    eyebrow: "Sourcing & More",
    title: "Go further down the bean trail.",
    items: [
      { label: "Origins", value: "Colombia · Ethiopia · Sumatra" },
      { label: "Newsletter", value: "First look at new lots" },
      { label: "Events", value: "Cuppings each month" },
    ],
  },
];

export default function VisitUsPage() {
  return (
    <main id="content" className="relative min-h-screen">
      <VisitBackground />
      <div className="relative z-10">
        <div className="relative z-10 mx-auto max-w-7xl px-8 py-24">
          <header className="max-w-3xl">
            <p className="text-xs uppercase tracking-eyebrow text-accent">Visit · Locations</p>
            <h1 className="mt-8 font-serif text-[clamp(56px,9vw,112px)] leading-[0.9] tracking-[-0.05em]">
              Come see where the beans live.
            </h1>
          </header>

          <div className="mt-24 grid gap-8 md:grid-cols-3">
            {locations.map((location) => (
              <article
                key={location.eyebrow}
                data-testid="visit-glass-card"
                className={glassCardClass}
              >
                <p className="text-xs uppercase tracking-eyebrow text-accent">{location.eyebrow}</p>
                <h2 className="mt-6 font-serif text-2xl text-foreground">{location.title}</h2>
                <dl className="mt-8 space-y-6">
                  {location.items.map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs uppercase tracking-[0.18em] text-accent">{item.label}</dt>
                      <dd className="mt-2 text-sm leading-6 text-muted">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <section className="mt-24 grid gap-8 lg:grid-cols-2">
            <div className="lg:pt-8">
              <p className="text-xs uppercase tracking-eyebrow text-accent">Book a visit</p>
              <h2 className="mt-6 max-w-xl font-serif text-4xl leading-[0.95] tracking-[-0.04em] text-foreground md:text-5xl">
                Tell us when you are coming by.
              </h2>
              <p className="mt-8 max-w-lg text-lg leading-8 text-muted">
                Drop a note with your name and a good email and we will set aside a seat, ready a
                pour, or walk you through the roastery floor.
              </p>
            </div>
            <div data-testid="visit-glass-card" className={glassCardClass}>
              <ContactForm action={submitContact} />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
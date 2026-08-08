import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { submitContact } from "@/app/actions/contact";

export const metadata: Metadata = { title: "Visit us" };

export default function ContactPage() {
  return (
    <main id="content" className="min-h-screen px-6 pb-24 pt-40 md:px-10 md:pt-56 lg:px-20">
      <div className="mx-auto grid max-w-content gap-16 md:grid-cols-2">
        <div><p className="mb-6 text-xs uppercase tracking-eyebrow text-accent">Shop · Subscribe · Visit</p><h1 className="font-serif text-6xl leading-[0.9] tracking-[-0.055em] md:text-8xl">Let’s make your next cup count.</h1></div>
        <div className="border-t border-line pt-8"><p className="max-w-lg text-lg leading-8 text-muted">Visit us at 18 Market Lane, Monday–Saturday, 7–3. Or leave a note and we’ll get back to you.</p><a className="mt-8 inline-flex border-b border-accent pb-2 text-sm transition-transform duration-300 ease-signature hover:translate-x-1 focus-visible:translate-x-1" href="mailto:hello@thelocalbean.example">hello@thelocalbean.example</a><ContactForm action={submitContact} /></div>
      </div>
    </main>
  );
}

import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import { subscribeNewsletter } from "@/app/actions/newsletter";
import type { FormState } from "@/app/actions/form-state";

export default function Footer({ action = subscribeNewsletter }: { action?: (state: FormState, formData: FormData) => Promise<FormState> }) {
  return <footer className="deferred-section border-t border-line px-6 py-16 md:px-10 md:py-24 lg:px-20" aria-labelledby="footer-title" data-pattern-source="21st-originui-newsletter">
    <div className="mx-auto grid max-w-site gap-12 md:grid-cols-[1.15fr_1fr] md:gap-24">
      <div><p className="text-xs uppercase tracking-eyebrow text-accent">Notes from the roastery · No noise</p><h2 id="footer-title" className="mt-5 max-w-xl font-serif text-5xl leading-[.96] tracking-heading md:text-7xl">Stay close to the <em className="font-normal text-muted">next roast.</em></h2></div>
      <div className="border-t border-line pt-8"><p className="max-w-lg text-sm leading-7 text-muted">New releases, origin stories, and useful brewing notes. Sent only when there is something worth saying.</p><NewsletterForm action={action} /></div>
    </div>
    <div className="mx-auto mt-16 flex max-w-site flex-col gap-6 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} The Local Bean</p><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3"><Link href="/about" className="footer-link">Our story</Link><Link href="/visit-us" className="footer-link">Locations</Link><Link href="/contact" className="footer-link">Visit us</Link><Link href="/privacy" className="footer-link">Privacy</Link><Link href="/terms" className="footer-link">Terms</Link><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="footer-link" aria-label="Instagram (opens in a new tab)">Instagram</a></nav>
    </div>
  </footer>;
}

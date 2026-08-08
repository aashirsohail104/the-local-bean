"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/app/actions/form-state";

const initialState: FormState = { ok: false, message: null };

function JoinButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="min-h-12 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-transform duration-300 ease-signature hover:-translate-y-1 active:scale-[0.98] disabled:opacity-60">{pending ? "Joining…" : "Join the list"}</button>;
}

export default function NewsletterForm({ action }: { action: (state: FormState, formData: FormData) => Promise<FormState> }) {
  const [state, formAction] = useActionState(action, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const hasErrors = Boolean(state.errors && Object.values(state.errors).some((errors) => errors?.length));
  useEffect(() => {
    if (!hasErrors) return;
    formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [hasErrors, state]);
  return <form ref={formRef} action={formAction} className="mt-6 space-y-4" noValidate>
    <label htmlFor="newsletter-email" className="sr-only">Newsletter email</label>
     <div className="flex flex-col gap-3 sm:flex-row"><input id="newsletter-email" name="email" type="email" required autoComplete="email" autoFocus={Boolean(state.errors?.email?.length)} placeholder="Your email address" aria-invalid={Boolean(state.errors?.email?.length)} aria-describedby={state.errors?.email?.length ? "newsletter-email-error" : undefined} className="form-input min-h-12 flex-1" /><JoinButton /></div>
    {state.errors?.email?.map((error) => <p id="newsletter-email-error" role="alert" key={error} className="text-sm text-accent">{error}</p>)}
    <label htmlFor="newsletter-consent" className="flex items-start gap-3 text-xs leading-5 text-muted"><input id="newsletter-consent" aria-label="Newsletter consent" name="consent" value="true" type="checkbox" required aria-invalid={Boolean(state.errors?.consent?.length)} aria-describedby={state.errors?.consent?.length ? "newsletter-consent-error" : undefined} className="mt-1 size-4 accent-accent" /> <span>I agree to receive occasional notes from The Local Bean.</span></label>
    {state.errors?.consent?.map((error) => <p id="newsletter-consent-error" role="alert" key={error} className="text-sm text-accent">{error}</p>)}
    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
    {state.errors?._form?.map((error) => <p role="alert" key={error} className="text-sm text-accent">{error}</p>)}
    {state.ok && state.message ? <p role="status" aria-live="polite" className="text-sm text-accent">{state.message}</p> : null}
  </form>;
}

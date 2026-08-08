"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { FormState } from "@/app/actions/form-state";
import { signatureEase } from "@/components/motion/presets";

const initialState: FormState = { ok: false, message: null };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="inline-flex min-h-14 items-center rounded-full bg-accent px-7 text-sm font-semibold text-accent-ink transition-transform duration-300 ease-signature hover:-translate-y-1 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60">
      {pending ? "Sending…" : "Send message"}
      <span aria-hidden="true" className="ml-5">→</span>
    </button>
  );
}

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors?.length) return null;
  return <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-accent">{errors[0]}</p>;
}

export default function ContactForm({ action }: { action: (state: FormState, formData: FormData) => Promise<FormState> }) {
  const [state, formAction] = useActionState(action, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const reduce = useReducedMotion();
  const describedBy = (id: string, errors?: string[]) => errors?.length ? `${id}-error` : undefined;
  const messageDescribedBy = state.errors?.message?.length ? "message-hint message-error" : "message-hint";
  const hasErrors = Boolean(state.errors && Object.values(state.errors).some((errors) => errors?.length));

  useEffect(() => {
    if (!hasErrors) return;
    formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [hasErrors, state]);

  return (
    <form ref={formRef} action={formAction} className="mt-12 space-y-8 border-t border-line pt-8" noValidate>
      <p className="text-xs uppercase tracking-eyebrow text-accent">Tell us what you brew, or what you need.</p>
      <AnimatePresence initial={false}>
        {hasErrors ? (
          <motion.div
            key="contact-error-summary"
            role="alert"
            aria-label="There are errors in your submission"
            tabIndex={-1}
            className="rounded-md border border-accent px-4 py-3 text-sm text-accent"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.24, ease: signatureEase }}
          >
            Please review the highlighted fields.
          </motion.div>
        ) : null}
      </AnimatePresence>
      <div className="grid gap-8 sm:grid-cols-2">
         <label className="block text-xs uppercase tracking-[0.18em] text-muted" htmlFor="contact-name">Name<input id="contact-name" name="name" required autoComplete="name" autoFocus={Boolean(state.errors?.name?.length)} aria-invalid={Boolean(state.errors?.name?.length)} aria-describedby={describedBy("name", state.errors?.name)} className="form-input" /></label>
         <label className="block text-xs uppercase tracking-[0.18em] text-muted" htmlFor="contact-email">Email<input id="contact-email" name="email" type="email" required autoComplete="email" aria-invalid={Boolean(state.errors?.email?.length)} aria-describedby={describedBy("email", state.errors?.email)} className="form-input" /></label>
      </div>
      <div>
         <label className="block text-xs uppercase tracking-[0.18em] text-muted" htmlFor="contact-message">Message<textarea id="contact-message" name="message" required rows={5} aria-invalid={Boolean(state.errors?.message?.length)} aria-describedby={messageDescribedBy} className="form-input resize-y" /></label>
         <p id="message-hint" className="mt-2 text-xs normal-case tracking-normal text-muted">A few details help us answer well.</p>
        <FieldError id="message" errors={state.errors?.message} />
      </div>
      <FieldError id="name" errors={state.errors?.name} />
      <FieldError id="email" errors={state.errors?.email} />
      <label className="flex items-start gap-3 text-sm leading-6 text-muted" htmlFor="contact-consent"><input id="contact-consent" aria-label="Consent" name="consent" value="true" type="checkbox" required aria-invalid={Boolean(state.errors?.consent?.length)} aria-describedby={describedBy("consent", state.errors?.consent)} className="mt-1 size-4 accent-accent" /> <span>I agree to be contacted about my message.</span></label>
      <FieldError id="consent" errors={state.errors?.consent} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
      {state.errors?._form?.map((error) => <p role="alert" key={error} className="text-sm text-accent">{error}</p>)}
      {state.ok && state.message ? <p role="status" aria-live="polite" className="text-sm text-accent">{state.message}</p> : null}
      <SubmitButton />
    </form>
  );
}

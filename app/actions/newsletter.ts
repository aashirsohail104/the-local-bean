"use server";

import { sendNewsletterWelcome } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/schemas/newsletter";

import {
  formDataValues,
  genericFormError,
  requestIp,
  type FormState,
} from "./form-state";

const successState: FormState = { ok: true, message: "You're on the list." };

export async function subscribeNewsletter(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  if (formData.get("website")) return successState;

  const parsed = newsletterSchema.safeParse(
    formDataValues(formData, ["email", "consent", "website"]),
  );

  if (!parsed.success) {
    return {
      ok: false,
      message: null,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  if (isRateLimited(`newsletter:${await requestIp()}`))
    return genericFormError();

  try {
    await sendNewsletterWelcome(parsed.data);
    return successState;
  } catch {
    console.error("Newsletter email delivery failed.");
    return genericFormError();
  }
}

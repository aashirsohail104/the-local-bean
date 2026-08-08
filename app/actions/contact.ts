"use server";

import { sendContactMessage } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/schemas/contact";

import {
  formDataValues,
  genericFormError,
  requestIp,
  type FormState,
} from "./form-state";

const successState: FormState = { ok: true, message: "Message sent." };

export async function submitContact(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  if (formData.get("website")) return successState;

  const parsed = contactSchema.safeParse(
    formDataValues(formData, [
      "name",
      "email",
      "message",
      "consent",
      "website",
    ]),
  );

  if (!parsed.success) {
    return {
      ok: false,
      message: null,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  if (isRateLimited(`contact:${await requestIp()}`)) return genericFormError();

  try {
    await sendContactMessage(parsed.data);
    return successState;
  } catch {
    console.error("Contact email delivery failed.");
    return genericFormError();
  }
}

import { z } from "zod";

const requiredConsent = z.literal("true", {
  error: "Consent is required.",
});

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required.")
    .max(80, "Name is too long."),
  email: z.email("Enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(1, "Message is required.")
    .max(2_000, "Message is too long."),
  consent: requiredConsent,
  website: z.string().max(0, "Invalid submission."),
});

export type ContactInput = z.infer<typeof contactSchema>;

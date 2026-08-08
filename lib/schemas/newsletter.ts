import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.email("Enter a valid email address."),
  consent: z.literal("true", { error: "Consent is required." }),
  website: z.string().max(0, "Invalid submission."),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

import "server-only";

import { Resend } from "resend";

import type { ContactInput } from "@/lib/schemas/contact";
import type { NewsletterInput } from "@/lib/schemas/newsletter";

type EmailConfig = {
  apiKey: string;
  contactInbox: string;
  fromEmail: string;
};

function getEmailConfig(): EmailConfig {
  const apiKey = process.env.RESEND_API_KEY;
  const contactInbox = process.env.CONTACT_INBOX_EMAIL;
  const fromEmail = process.env.FROM_EMAIL;

  if (!apiKey || !contactInbox || !fromEmail) {
    throw new Error("Email service is not configured.");
  }

  return { apiKey, contactInbox, fromEmail };
}

async function send(
  config: EmailConfig,
  message: Parameters<Resend["emails"]["send"]>[0],
) {
  const { error } = await new Resend(config.apiKey).emails.send(message);

  if (error) {
    throw new Error("Email provider rejected the request.");
  }
}

export async function sendContactMessage(input: ContactInput): Promise<void> {
  const config = getEmailConfig();

  await send(config, {
    from: config.fromEmail,
    to: config.contactInbox,
    replyTo: input.email,
    subject: `Contact message from ${input.name}`,
    text: `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
  });
}

export async function sendNewsletterWelcome(
  input: NewsletterInput,
): Promise<void> {
  const config = getEmailConfig();

  await send(config, {
    from: config.fromEmail,
    to: input.email,
    subject: "Welcome to The Local Bean",
    text: "You're on the list. We'll be in touch with small-batch coffee updates.",
  });
}

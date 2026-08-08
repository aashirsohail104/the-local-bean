import { beforeEach, describe, expect, test, vi } from "vitest";

import { submitContact } from "@/app/actions/contact";
import { subscribeNewsletter } from "@/app/actions/newsletter";
import { sendContactMessage, sendNewsletterWelcome } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";

vi.mock("@/lib/email", () => ({
  sendContactMessage: vi.fn(),
  sendNewsletterWelcome: vi.fn(),
}));

vi.mock("@/lib/rate-limit", () => ({
  isRateLimited: vi.fn(),
}));

const initialState = { ok: false, message: null };

function contactForm(overrides: Record<string, string> = {}) {
  const form = new FormData();
  const fields = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    message: "I would like to learn more.",
    consent: "true",
    website: "",
    ...overrides,
  };
  Object.entries(fields).forEach(([key, value]) => form.set(key, value));
  return form;
}

function newsletterForm(overrides: Record<string, string> = {}) {
  const form = new FormData();
  const fields = {
    email: "ada@example.com",
    consent: "true",
    website: "",
    ...overrides,
  };
  Object.entries(fields).forEach(([key, value]) => form.set(key, value));
  return form;
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(isRateLimited).mockReturnValue(false);
  vi.mocked(sendContactMessage).mockResolvedValue(undefined);
  vi.mocked(sendNewsletterWelcome).mockResolvedValue(undefined);
});

describe("submitContact", () => {
  test("returns the contact success state", async () => {
    const state = await submitContact(initialState, contactForm());

    expect(state).toEqual({ ok: true, message: "Message sent." });
  });

  test("returns field errors for invalid contact input", async () => {
    const state = await submitContact(
      initialState,
      contactForm({
        name: "",
        email: "invalid",
        message: "",
        consent: "false",
      }),
    );

    expect(state.ok).toBe(false);
    expect(state.message).toBeNull();
    expect(state.errors).toEqual(
      expect.objectContaining({
        name: expect.any(Array),
        email: expect.any(Array),
        message: expect.any(Array),
        consent: expect.any(Array),
      }),
    );
  });

  test("returns silent success for a filled contact honeypot", async () => {
    const state = await submitContact(
      initialState,
      contactForm({ website: "https://spam.test" }),
    );

    expect(state).toEqual({ ok: true, message: "Message sent." });
    expect(sendContactMessage).not.toHaveBeenCalled();
    expect(isRateLimited).not.toHaveBeenCalled();
  });

  test("returns a generic form error when contact submission is rate limited", async () => {
    vi.mocked(isRateLimited).mockReturnValue(true);

    const state = await submitContact(initialState, contactForm());

    expect(state.ok).toBe(false);
    expect(state.errors?._form?.[0]).toEqual(expect.any(String));
    expect(state.errors?._form?.[0]).not.toMatch(/retry|second|minute/i);
    expect(sendContactMessage).not.toHaveBeenCalled();
  });

  test("returns a safe form error when contact email delivery fails", async () => {
    vi.mocked(sendContactMessage).mockRejectedValue(
      new Error("RESEND_API_KEY leaked detail"),
    );

    const state = await submitContact(initialState, contactForm());

    expect(state.ok).toBe(false);
    expect(state.errors?._form?.[0]).toEqual(expect.any(String));
    expect(JSON.stringify(state)).not.toContain("RESEND_API_KEY");
  });
});

describe("subscribeNewsletter", () => {
  test("returns the newsletter success state", async () => {
    const state = await subscribeNewsletter(initialState, newsletterForm());

    expect(state).toEqual({ ok: true, message: "You're on the list." });
  });

  test("returns field errors for invalid newsletter input", async () => {
    const state = await subscribeNewsletter(
      initialState,
      newsletterForm({ email: "invalid", consent: "false" }),
    );

    expect(state.ok).toBe(false);
    expect(state.message).toBeNull();
    expect(state.errors).toEqual(
      expect.objectContaining({
        email: expect.any(Array),
        consent: expect.any(Array),
      }),
    );
  });

  test("returns silent success for a filled newsletter honeypot", async () => {
    const state = await subscribeNewsletter(
      initialState,
      newsletterForm({ website: "https://spam.test" }),
    );

    expect(state).toEqual({ ok: true, message: "You're on the list." });
    expect(sendNewsletterWelcome).not.toHaveBeenCalled();
    expect(isRateLimited).not.toHaveBeenCalled();
  });

  test("returns a generic form error when newsletter submission is rate limited", async () => {
    vi.mocked(isRateLimited).mockReturnValue(true);

    const state = await subscribeNewsletter(initialState, newsletterForm());

    expect(state.ok).toBe(false);
    expect(state.errors?._form?.[0]).toEqual(expect.any(String));
    expect(state.errors?._form?.[0]).not.toMatch(/retry|second|minute/i);
    expect(sendNewsletterWelcome).not.toHaveBeenCalled();
  });

  test("returns a safe form error when newsletter email delivery fails", async () => {
    vi.mocked(sendNewsletterWelcome).mockRejectedValue(
      new Error("RESEND_API_KEY leaked detail"),
    );

    const state = await subscribeNewsletter(initialState, newsletterForm());

    expect(state.ok).toBe(false);
    expect(state.errors?._form?.[0]).toEqual(expect.any(String));
    expect(JSON.stringify(state)).not.toContain("RESEND_API_KEY");
  });
});

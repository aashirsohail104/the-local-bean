import { describe, expect, test } from "vitest";

import { contactSchema } from "@/lib/schemas/contact";
import { newsletterSchema } from "@/lib/schemas/newsletter";

const validContact = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "I would like to learn more.",
  consent: "true",
  website: "",
};

const validNewsletter = {
  email: "ada@example.com",
  consent: "true",
  website: "",
};

function fieldErrors(result: ReturnType<typeof contactSchema.safeParse>) {
  if (result.success) return {};
  return result.error.flatten().fieldErrors;
}

describe("contactSchema", () => {
  test("accepts a contract-compliant contact submission", () => {
    const result = contactSchema.safeParse(validContact);

    expect(result.success).toBe(true);
  });

  test("trims contact name whitespace", () => {
    const result = contactSchema.safeParse({
      ...validContact,
      name: "  Ada  ",
    });

    expect(result.success && result.data.name).toBe("Ada");
  });

  test.each([
    ["empty", ""],
    ["whitespace-only", "   "],
    ["over 80 characters", "a".repeat(81)],
  ])("rejects a %s contact name", (_case, name) => {
    const errors = fieldErrors(
      contactSchema.safeParse({ ...validContact, name }),
    );

    expect(errors.name?.length).toBeGreaterThan(0);
  });

  test("accepts a contact name at the 80-character boundary", () => {
    const result = contactSchema.safeParse({
      ...validContact,
      name: "a".repeat(80),
    });

    expect(result.success).toBe(true);
  });

  test("rejects an invalid contact email", () => {
    const errors = fieldErrors(
      contactSchema.safeParse({ ...validContact, email: "not-an-email" }),
    );

    expect(errors.email?.length).toBeGreaterThan(0);
  });

  test("trims contact message whitespace", () => {
    const result = contactSchema.safeParse({
      ...validContact,
      message: "  Hello  ",
    });

    expect(result.success && result.data.message).toBe("Hello");
  });

  test.each([
    ["empty", ""],
    ["whitespace-only", "   "],
    ["over 2000 characters", "a".repeat(2001)],
  ])("rejects a %s contact message", (_case, message) => {
    const errors = fieldErrors(
      contactSchema.safeParse({ ...validContact, message }),
    );

    expect(errors.message?.length).toBeGreaterThan(0);
  });

  test("accepts a contact message at the 2000-character boundary", () => {
    const result = contactSchema.safeParse({
      ...validContact,
      message: "a".repeat(2000),
    });

    expect(result.success).toBe(true);
  });

  test.each([[undefined], ["false"], ["on"], [true]])(
    "rejects contact consent value %s",
    (consent) => {
      const errors = fieldErrors(
        contactSchema.safeParse({ ...validContact, consent }),
      );

      expect(errors.consent?.length).toBeGreaterThan(0);
    },
  );

  test("rejects a filled contact honeypot", () => {
    const errors = fieldErrors(
      contactSchema.safeParse({
        ...validContact,
        website: "https://spam.test",
      }),
    );

    expect(errors.website?.length).toBeGreaterThan(0);
  });
});

describe("newsletterSchema", () => {
  test("accepts a contract-compliant newsletter submission", () => {
    const result = newsletterSchema.safeParse(validNewsletter);

    expect(result.success).toBe(true);
  });

  test("rejects an invalid newsletter email", () => {
    const result = newsletterSchema.safeParse({
      ...validNewsletter,
      email: "not-an-email",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.email?.length).toBeGreaterThan(
        0,
      );
    }
  });

  test.each([[undefined], ["false"], ["on"], [true]])(
    "rejects newsletter consent value %s",
    (consent) => {
      const result = newsletterSchema.safeParse({
        ...validNewsletter,
        consent,
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(
          result.error.flatten().fieldErrors.consent?.length,
        ).toBeGreaterThan(0);
      }
    },
  );

  test("rejects a filled newsletter honeypot", () => {
    const result = newsletterSchema.safeParse({
      ...validNewsletter,
      website: "https://spam.test",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(
        result.error.flatten().fieldErrors.website?.length,
      ).toBeGreaterThan(0);
    }
  });
});

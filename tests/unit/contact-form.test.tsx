import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { axe, toHaveNoViolations } from "jest-axe";

import ContactForm from "@/components/contact/ContactForm";

expect.extend(toHaveNoViolations);

describe("ContactForm", () => {
  test("exposes the complete accessible contact contract", () => {
    render(<ContactForm action={vi.fn()} />);

    expect(screen.getByRole("textbox", { name: /name/i })).toHaveAttribute("name", "name");
    expect(screen.getByRole("textbox", { name: /email/i })).toHaveAttribute("name", "email");
    expect(screen.getByRole("textbox", { name: /message/i })).toHaveAttribute("name", "message");
    expect(screen.getByRole("checkbox", { name: /consent/i })).toHaveAttribute("value", "true");
    expect(document.querySelector('input[name="website"]')).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("button", { name: /send message/i })).toBeEnabled();
    expect(screen.getByText(/tell us what you brew/i)).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /message/i })).toHaveAttribute("aria-describedby", "message-hint");
  });

  test("renders field and form errors returned by the action", async () => {
    const action = vi.fn().mockResolvedValue({
      ok: false,
      message: null,
      errors: {
        email: ["Enter a valid email address."],
        _form: ["We could not send your message."],
      },
    });
    render(<ContactForm action={action} />);

    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText("Enter a valid email address.")).toHaveAttribute("role", "alert");
    expect(screen.getByText("We could not send your message.")).toHaveAttribute("role", "alert");
    expect(screen.getByRole("textbox", { name: /email/i })).toHaveAttribute("aria-invalid", "true");
  });

  test("announces the exact success state", async () => {
    const action = vi.fn().mockResolvedValue({ ok: true, message: "Message sent." });
    render(<ContactForm action={action} />);

    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText("Message sent.")).toHaveAttribute("role", "status");
  });

  test("focuses the first invalid field and exposes an error summary after submission", async () => {
    const action = vi.fn().mockResolvedValue({
      ok: false,
      message: null,
      errors: { name: ["Name is required."], email: ["Enter a valid email address."] },
    });
    render(<ContactForm action={action} />);

    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    const summary = await screen.findByRole("alert", { name: /there are errors/i });
    expect(summary).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("textbox", { name: /name/i })).toHaveFocus();
    expect(screen.getByRole("textbox", { name: /name/i })).toHaveAttribute("aria-describedby", "name-error");
    expect(screen.getByRole("textbox", { name: /email/i })).toHaveAttribute("aria-describedby", "email-error");
  });

  test("associates consent errors with the checkbox", async () => {
    const action = vi.fn().mockResolvedValue({ ok: false, message: null, errors: { consent: ["Consent is required."] } });
    render(<ContactForm action={action} />);
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText("Consent is required.")).toHaveAttribute("id", "consent-error");
    expect(screen.getByRole("checkbox", { name: /consent/i })).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("checkbox", { name: /consent/i })).toHaveAttribute("aria-describedby", "consent-error");
  });

  test("has no accessibility violations", async () => {
    const { container } = render(<ContactForm action={vi.fn()} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

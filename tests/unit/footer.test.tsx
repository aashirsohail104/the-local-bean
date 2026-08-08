import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";

import Footer from "@/components/footer/Footer";

vi.mock("@/app/actions/newsletter", () => ({ subscribeNewsletter: vi.fn() }));

describe("Footer", () => {
  test("provides newsletter fields and real social/legal destinations", () => {
    render(<Footer />);

    expect(screen.getByRole("textbox", { name: /newsletter email/i })).toHaveAttribute("name", "email");
    expect(screen.getByRole("checkbox", { name: /newsletter consent/i })).toHaveAttribute("value", "true");
    expect(document.querySelector('footer input[name="website"]')).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("link", { name: /instagram/i })).toHaveAttribute("href", "https://www.instagram.com/");
    expect(screen.getByRole("link", { name: /privacy/i })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: /terms/i })).toHaveAttribute("href", "/terms");
    expect(screen.getByText(/notes from the roastery/i)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toHaveAttribute("data-pattern-source", "21st-originui-newsletter");
  });

  test("announces newsletter field errors and exact success copy", async () => {
    const action = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, message: null, errors: { email: ["Enter a valid email address."] } })
      .mockResolvedValueOnce({ ok: true, message: "You're on the list." });
    const { rerender } = render(<Footer action={action} />);

    await userEvent.click(screen.getByRole("button", { name: /join the list/i }));
    expect(await screen.findByText("Enter a valid email address.")).toHaveAttribute("role", "alert");

    rerender(<Footer action={action} key="second-attempt" />);
    await userEvent.click(screen.getByRole("button", { name: /join the list/i }));
    expect(await screen.findByText("You're on the list.")).toHaveAttribute("role", "status");
  });

  test("associates newsletter consent errors and preserves a pressed control state", async () => {
    const action = vi.fn().mockResolvedValue({ ok: false, message: null, errors: { consent: ["Consent is required."] } });
    render(<Footer action={action} />);
    expect(screen.getByRole("button", { name: /join the list/i })).toHaveClass("active:scale-[0.98]");
    await userEvent.click(screen.getByRole("button", { name: /join the list/i }));
    expect(await screen.findByText("Consent is required.")).toHaveAttribute("id", "newsletter-consent-error");
    expect(screen.getByRole("checkbox", { name: /newsletter consent/i })).toHaveAttribute("aria-describedby", "newsletter-consent-error");
  });
});

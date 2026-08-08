import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Hero from "@/components/hero/Hero";

describe("Hero", () => {
  test("communicates local small-batch luxury with one clear CTA", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { name: /small-batch coffee/i })).toBeInTheDocument();
    expect(screen.getByText(/locally roasted/i)).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByRole("link", { name: /shop the roast/i })).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("region", { name: /small-batch coffee/i })).toHaveClass("min-h-svh");
    expect(screen.getByText(/01 \/ 04/i)).toBeInTheDocument();
    expect(screen.getByText(/ethiopia · colombia · rwanda · brazil/i)).toBeInTheDocument();
  });
});

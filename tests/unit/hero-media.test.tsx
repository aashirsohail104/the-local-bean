import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import HeroMedia from "@/components/hero/HeroMedia";

describe("HeroMedia", () => {
  test("rejects unapproved video and renders the polished fallback", () => {
    render(<HeroMedia />);
    expect(screen.queryByTestId("hero-media")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: /roasted coffee bean/i })).toBeInTheDocument();
  });
});

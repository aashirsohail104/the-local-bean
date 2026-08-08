import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import CustomCursor from "@/components/motion/CustomCursor";

describe("CustomCursor", () => {
  test("is decorative and follows fine-pointer movement", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockImplementation((query: string) => ({ matches: query.includes("pointer: fine") })));
    render(<CustomCursor />);
    fireEvent.pointerMove(window, { clientX: 80, clientY: 96 });
    const indicator = screen.getByTestId("cursor-indicator");
    expect(indicator).toHaveAttribute("data-cursor-enabled", "true");
    expect(indicator).toHaveAttribute("aria-hidden", "true");
    expect(indicator).toHaveAttribute("data-cursor-label", "Explore");
    expect(indicator).toHaveStyle({ transform: "translate3d(80px, 96px, 0)" });
    vi.unstubAllGlobals();
  });

  test("does not render for coarse pointers", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: false }));
    render(<CustomCursor />);
    expect(screen.getByTestId("cursor-indicator")).toHaveClass("cursor-indicator");
    vi.unstubAllGlobals();
  });

  test("marks the indicator hovered for pointer and keyboard-equivalent focus states", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("pointer: fine"),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })));
    render(
      <>
        <a href="/about">About</a>
        <CustomCursor />
      </>,
    );
    const link = screen.getByRole("link", { name: "About" });
    const indicator = screen.getByTestId("cursor-indicator");

    fireEvent.pointerOver(link);
    expect(indicator).toHaveClass("cursor-indicator--hover");
    fireEvent.focusIn(link);
    expect(indicator).toHaveClass("cursor-indicator--hover");
    fireEvent.pointerOut(link);
    expect(indicator).not.toHaveClass("cursor-indicator--hover");

    vi.unstubAllGlobals();
  });
});

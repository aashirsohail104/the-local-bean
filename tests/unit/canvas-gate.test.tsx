import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import CanvasGate from "@/components/three/CanvasGate";

vi.mock("@/components/three/HeroScene", () => ({ default: () => <div data-testid="webgl-scene" /> }));

afterEach(() => vi.restoreAllMocks());

describe("CanvasGate", () => {
  test("always exposes a visible non-WebGL fallback", () => {
    render(<CanvasGate />);
    expect(screen.getByRole("img", { name: /roasted coffee bean/i })).toBeInTheDocument();
  });

  test("does not mount the WebGL scene when runtime WebGL is unavailable", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    render(<CanvasGate />);
    await act(async () => { await new Promise((resolve) => requestAnimationFrame(resolve)); });
    expect(screen.queryByTestId("webgl-scene")).not.toBeInTheDocument();
  });

  test("defers the WebGL scene until fine-pointer intent", async () => {
    vi.stubGlobal("matchMedia", vi.fn().mockImplementation((query: string) => ({ matches: query.includes("pointer: fine") })));
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as RenderingContext);
    render(<CanvasGate />);
    await act(async () => { await new Promise((resolve) => requestAnimationFrame(resolve)); });
    expect(screen.queryByTestId("webgl-scene")).not.toBeInTheDocument();
    fireEvent.pointerMove(window, { pointerType: "mouse" });
    expect(await screen.findByTestId("webgl-scene")).toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  test("does not mount the WebGL scene when reduced motion is requested", async () => {
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as RenderingContext);
    render(<CanvasGate />);
    await act(async () => { await new Promise((resolve) => requestAnimationFrame(resolve)); });
    expect(screen.queryByTestId("webgl-scene")).not.toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  test("keeps the static fallback when renderer initialization throws", async () => {
    vi.doMock("@/components/three/HeroScene", () => ({ default: () => { throw new Error("renderer failed"); } }));
    vi.resetModules();
    const { default: Gate } = await import("@/components/three/CanvasGate");
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as RenderingContext);
    render(<Gate />);
    await act(async () => { await new Promise((resolve) => requestAnimationFrame(resolve)); });
    expect(screen.getByRole("img", { name: /roasted coffee bean/i })).toBeInTheDocument();
  });
});

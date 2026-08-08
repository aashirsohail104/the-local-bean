import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import VisitBackground from "@/components/visit/VisitBackground";

const VIDEO_SRC = "/videos/AINMATE_THIS_202607261650.mp4";

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe("VisitBackground", () => {
  test("renders an autoplaying muted looping video by default", () => {
    mockMatchMedia(false);
    render(<VisitBackground />);
    const video = screen.queryByTestId("visit-bg-video-element");
    expect(video).not.toBeNull();
    expect(video?.tagName).toBe("VIDEO");
    expect(video).toHaveAttribute("src", VIDEO_SRC);
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByTestId("visit-bg-video")).toBeInTheDocument();
  });

  test("renders the static styled frame and no autoplay video when reduced motion is preferred", () => {
    mockMatchMedia(true);
    render(<VisitBackground />);
    expect(screen.queryByTestId("visit-bg-video-element")).not.toBeInTheDocument();
    expect(screen.getByTestId("visit-static-fallback")).toBeInTheDocument();
    expect(screen.queryByTestId("visit-bg-video")).not.toBeInTheDocument();
  });
});

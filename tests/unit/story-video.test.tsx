import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import StoryVideo from "@/app/components/story/StoryVideo";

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

describe("StoryVideo", () => {
  test("renders an autoplaying muted looping video by default", () => {
    mockMatchMedia(false);
    render(<StoryVideo />);
    const video = screen.queryByTestId("story-video");
    expect(video).not.toBeNull();
    expect(video?.tagName).toBe("VIDEO");
    expect(video).toHaveAttribute("src", "/video/coffee-pour.mp4");
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
  });

  test("renders the static frame and no autoplay video when reduced motion is preferred", () => {
    mockMatchMedia(true);
    render(<StoryVideo />);
    expect(screen.queryByTestId("story-video")).not.toBeInTheDocument();
    expect(screen.getByTestId("story-static-fallback")).toBeInTheDocument();
  });
});
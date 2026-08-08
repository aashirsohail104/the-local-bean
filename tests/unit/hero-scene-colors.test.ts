import { describe, expect, test } from "vitest";
import { sceneColors } from "@/components/three/scene-colors";

describe("HeroScene colors", () => {
  test("uses Three.js-compatible palette colors", () => {
    expect(sceneColors).toEqual({ surfaceRaised: "#2c2925", accent: "#e6a34a" });
    expect(Object.values(sceneColors).every((color) => /^#[0-9a-f]{6}$/i.test(color))).toBe(true);
  });
});

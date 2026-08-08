import { describe, expect, test } from "vitest";
import { typography } from "@/lib/design/typography";

describe("typography", () => {
  test("uses only the mandated Inter and Fraunces families", () => {
    expect(typography.sans).toContain("Inter");
    expect(typography.serif).toContain("Fraunces");
    expect(typography.sans).not.toContain("system-ui");
    expect(typography.serif).not.toContain("Georgia");
    expect(typography.sans).not.toMatch(/woff|google/i);
    expect(typography.serif).not.toMatch(/woff|google/i);
  });
});

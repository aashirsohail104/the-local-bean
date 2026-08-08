import { describe, expect, test } from "vitest";

import {
  assertRateLimitDeployment,
  createRateLimiter,
} from "@/lib/rate-limit";

describe("createRateLimiter", () => {
  test("limits a key after the configured number of attempts", () => {
    const limiter = createRateLimiter({
      limit: 2,
      windowMs: 1_000,
      now: () => 0,
    });

    expect(limiter.isRateLimited("contact:203.0.113.1")).toBe(false);
    expect(limiter.isRateLimited("contact:203.0.113.1")).toBe(false);
    expect(limiter.isRateLimited("contact:203.0.113.1")).toBe(true);
  });

  test("tracks different keys independently", () => {
    const limiter = createRateLimiter({
      limit: 1,
      windowMs: 1_000,
      now: () => 0,
    });

    expect(limiter.isRateLimited("contact:203.0.113.1")).toBe(false);
    expect(limiter.isRateLimited("contact:203.0.113.2")).toBe(false);
  });

  test("starts a new window at the expiry boundary", () => {
    let now = 0;
    const limiter = createRateLimiter({
      limit: 1,
      windowMs: 1_000,
      now: () => now,
    });
    limiter.isRateLimited("contact:203.0.113.1");
    now = 1_000;

    expect(limiter.isRateLimited("contact:203.0.113.1")).toBe(false);
  });
});

describe("assertRateLimitDeployment", () => {
  test("rejects an implicit process-local limiter in production", () => {
    expect(() =>
      assertRateLimitDeployment("production", undefined, undefined),
    ).toThrow(
      /FORM_RATE_LIMIT_BACKEND=memory/,
    );
  });

  test("rejects production without an explicit single-process deployment", () => {
    expect(() =>
      assertRateLimitDeployment("production", "memory", undefined),
    ).toThrow(/FORM_RATE_LIMIT_DEPLOYMENT=single-process/);
  });

  test("rejects multi-instance production", () => {
    expect(() =>
      assertRateLimitDeployment("production", "memory", "multi-instance"),
    ).toThrow(/Multi-instance deployment is unsupported/);
  });

  test("rejects multiple configured Node workers", () => {
    expect(() =>
      assertRateLimitDeployment("production", "memory", "single-process", "2"),
    ).toThrow(/WEB_CONCURRENCY=1/);
  });

  test("allows an explicitly constrained single-process production deployment", () => {
    expect(() =>
      assertRateLimitDeployment("production", "memory", "single-process", "1"),
    ).not.toThrow();
  });
});

import { afterEach, describe, expect, test } from "vitest";

import { resolveRequestIp } from "@/app/actions/form-state";

const originalHeader = process.env.FORM_TRUSTED_IP_HEADER;

afterEach(() => {
  if (originalHeader === undefined) {
    delete process.env.FORM_TRUSTED_IP_HEADER;
  } else {
    process.env.FORM_TRUSTED_IP_HEADER = originalHeader;
  }
});

describe("resolveRequestIp", () => {
  test("ignores client-controlled forwarding headers by default", () => {
    const headers = new Headers({
      "x-forwarded-for": "203.0.113.10",
      "x-real-ip": "203.0.113.11",
    });

    expect(resolveRequestIp(headers)).toBe("unknown");
  });

  test("uses only the explicitly configured trusted-proxy header", () => {
    process.env.FORM_TRUSTED_IP_HEADER = "x-platform-client-ip";
    const headers = new Headers({
      "x-forwarded-for": "203.0.113.10",
      "x-platform-client-ip": "198.51.100.7",
    });

    expect(resolveRequestIp(headers)).toBe("198.51.100.7");
  });

  test("fails safely when a trusted-proxy header is missing or invalid", () => {
    process.env.FORM_TRUSTED_IP_HEADER = "x-platform-client-ip";

    expect(resolveRequestIp(new Headers())).toBe("unknown");
    expect(
      resolveRequestIp(
        new Headers({ "x-platform-client-ip": "attacker-controlled-value" }),
      ),
    ).toBe("unknown");
  });

  test("rejects unsafe trusted header configuration", () => {
    process.env.FORM_TRUSTED_IP_HEADER = "x-forwarded-for";

    expect(() => resolveRequestIp(new Headers())).toThrow(/must not be/);
  });
});

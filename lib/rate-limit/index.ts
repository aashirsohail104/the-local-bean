type RateLimitOptions = {
  limit: number;
  windowMs: number;
  now?: () => number;
};

type Window = {
  count: number;
  expiresAt: number;
};

/** v1 is process-local; production must explicitly acknowledge that boundary. */
export function assertRateLimitDeployment(
  environment = process.env.NODE_ENV,
  backend = process.env.FORM_RATE_LIMIT_BACKEND,
  deployment = process.env.FORM_RATE_LIMIT_DEPLOYMENT,
  webConcurrency = process.env.WEB_CONCURRENCY,
): void {
  if (environment !== "production") {
    return;
  }

  if (backend !== "memory") {
    throw new Error(
      "Process-local form rate limiting requires FORM_RATE_LIMIT_BACKEND=memory in production.",
    );
  }

  if (deployment !== "single-process") {
    const reason = deployment === "multi-instance"
      ? "Multi-instance deployment is unsupported by the v1 in-memory rate limiter."
      : "Process-local form rate limiting requires FORM_RATE_LIMIT_DEPLOYMENT=single-process in production.";
    throw new Error(reason);
  }

  if (webConcurrency !== undefined && webConcurrency !== "1") {
    throw new Error(
      "Process-local form rate limiting requires WEB_CONCURRENCY=1 when that variable is configured.",
    );
  }
}

export function createRateLimiter({
  limit,
  windowMs,
  now = Date.now,
}: RateLimitOptions) {
  if (!Number.isInteger(limit) || limit < 1 || windowMs < 1) {
    throw new Error("Rate-limit options must be positive.");
  }

  const windows = new Map<string, Window>();

  return {
    isRateLimited(key: string): boolean {
      const timestamp = now();
      const current = windows.get(key);

      if (!current || timestamp >= current.expiresAt) {
        windows.set(key, { count: 1, expiresAt: timestamp + windowMs });
        return false;
      }

      current.count += 1;
      return current.count > limit;
    },
    clear(): void {
      windows.clear();
    },
  };
}

// This process-local limiter is intentionally small for v1. Multi-instance and
// serverless production deployments are unsupported because they do not share this
// Map. Replace this module with an atomic shared limiter before scaling out.
const formLimiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1_000 });

export function isRateLimited(key: string): boolean {
  assertRateLimitDeployment();
  return formLimiter.isRateLimited(key);
}

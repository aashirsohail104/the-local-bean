import { isIP } from "node:net";

export type FormState = {
  ok: boolean;
  message: string | null;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
    consent?: string[];
    _form?: string[];
  };
};

export function formDataValues(formData: FormData, fields: string[]) {
  return Object.fromEntries(
    fields.map((field) => [field, formData.get(field)]),
  );
}

const unsafeForwardingHeaders = new Set(["x-forwarded-for", "x-real-ip"]);

export function resolveRequestIp(requestHeaders: Headers): string {
  const configuredHeader = process.env.FORM_TRUSTED_IP_HEADER?.trim().toLowerCase();

  if (!configuredHeader) return "unknown";
  if (
    !/^[a-z0-9-]+$/.test(configuredHeader) ||
    unsafeForwardingHeaders.has(configuredHeader)
  ) {
    throw new Error(
      "FORM_TRUSTED_IP_HEADER must not be a client-controlled forwarding header.",
    );
  }

  const value = requestHeaders.get(configuredHeader)?.trim();
  return value && isIP(value) ? value : "unknown";
}

export async function requestIp(): Promise<string> {
  try {
    const { headers } = await import("next/headers");
    return resolveRequestIp(await headers());
  } catch {
    return "unknown";
  }
}

export const genericFormError = (): FormState => ({
  ok: false,
  message: null,
  errors: { _form: ["We couldn't process your submission."] },
});

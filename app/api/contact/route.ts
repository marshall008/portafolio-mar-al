import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email";
import { BUDGET_KEYS, DEADLINE_KEYS, NEED_KEYS, isOneOf } from "@/lib/constants";
import { isRateLimited } from "@/lib/rateLimit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = 2000;

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isTrustedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // same-origin requests from older browsers may omit Origin
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json({ ok: false, errors: { form: "Petición no permitida." } }, { status: 403 });
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, errors: { form: "Demasiadas peticiones. Inténtalo de nuevo más tarde." } },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, errors: { form: "Petición inválida." } },
      { status: 400 }
    );
  }

  const input = (body ?? {}) as Record<string, unknown>;
  const { need, deadline, budget, message, name, email, company, phone, website } = input;

  // Honeypot: a hidden field real users never fill in. Bots that autofill every
  // field will trip it — pretend success without sending an email.
  if (typeof website === "string" && website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const errors: Record<string, string> = {};

  if (typeof name !== "string" || name.trim().length < 2 || name.length > MAX_FIELD_LENGTH) {
    errors.name = "Introduce tu nombre.";
  }
  if (typeof email !== "string" || !EMAIL_RE.test(email.trim()) || email.length > MAX_FIELD_LENGTH) {
    errors.email = "Introduce un email válido.";
  }
  if (!isOneOf(NEED_KEYS, need)) {
    errors.need = "Selecciona qué necesitas.";
  }
  if (typeof message === "string" && message.length > MAX_FIELD_LENGTH) {
    errors.message = "El mensaje es demasiado largo.";
  }
  for (const [field, value] of [["company", company], ["phone", phone]] as const) {
    if (typeof value === "string" && value.length > MAX_FIELD_LENGTH) {
      errors[field] = "Texto demasiado largo.";
    }
  }

  // Optional selects: an empty value is fine, anything else must be a known key.
  const optional = (keys: readonly string[], value: unknown) =>
    typeof value === "string" && value !== "" && !keys.includes(value) ? "Valor no válido." : undefined;
  const selectErrors: [string, string | undefined][] = [
    ["deadline", optional(DEADLINE_KEYS, deadline)],
    ["budget", optional(BUDGET_KEYS, budget)],
  ];
  for (const [field, problem] of selectErrors) {
    if (problem) errors[field] = problem;
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const clean = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : undefined);

  try {
    await sendContactEmail({
      need: need as string,
      deadline: clean(deadline),
      budget: clean(budget),
      message: clean(message),
      name: (name as string).trim(),
      email: (email as string).trim(),
      company: clean(company),
      phone: clean(phone),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error enviando email de contacto:", err);
    return NextResponse.json(
      {
        ok: false,
        errors: { form: "No se pudo enviar el mensaje. Inténtalo de nuevo más tarde." },
      },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email";
import { isServiceKey } from "@/lib/constants";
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

  const { name, email, phone, service, message, company } = (body ?? {}) as Record<string, unknown>;

  // Honeypot: a hidden field real users never fill in. Bots that autofill every
  // field will trip it — pretend success without sending an email.
  if (typeof company === "string" && company.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const errors: Record<string, string> = {};

  if (typeof name !== "string" || name.trim().length < 2 || name.length > MAX_FIELD_LENGTH) {
    errors.name = "Introduce tu nombre.";
  }
  if (typeof email !== "string" || !EMAIL_RE.test(email.trim()) || email.length > MAX_FIELD_LENGTH) {
    errors.email = "Introduce un email válido.";
  }
  if (typeof phone !== "string" || phone.trim().length < 6 || phone.length > MAX_FIELD_LENGTH) {
    errors.phone = "Introduce un teléfono válido.";
  }
  if (typeof service !== "string" || !isServiceKey(service)) {
    errors.service = "Selecciona un tipo de servicio.";
  }
  if (typeof message === "string" && message.length > MAX_FIELD_LENGTH) {
    errors.message = "El mensaje es demasiado largo.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  try {
    await sendContactEmail({
      name: (name as string).trim(),
      email: (email as string).trim(),
      phone: (phone as string).trim(),
      service: service as string,
      message: typeof message === "string" && message.trim() ? message.trim() : undefined,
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

import { Resend } from "resend";
import type { ServiceKey } from "./constants";

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message?: string;
};

const SERVICE_LABELS_CA: Record<ServiceKey, string> = {
  brand: "Disseny de marca",
  sports: "Disseny esportiu",
  editorial: "Disseny editorial",
  web: "Disseny web",
};

export async function sendContactEmail(data: ContactPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY no está configurada");
  }

  const resend = new Resend(apiKey);
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portafolio <onboarding@resend.dev>";

  if (!to) {
    throw new Error("CONTACT_TO_EMAIL no está configurada");
  }

  const serviceLabel = SERVICE_LABELS_CA[data.service as ServiceKey] ?? data.service;

  const html = `
    <h2>Nou missatge des del portafoli</h2>
    <p><strong>Nom:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Telèfon:</strong> ${escapeHtml(data.phone)}</p>
    <p><strong>Servei:</strong> ${escapeHtml(serviceLabel)}</p>
    ${data.message ? `<p><strong>Missatge:</strong><br/>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>` : ""}
  `;

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `Nou contacte: ${serviceLabel} — ${data.name}`,
    html,
  });

  // The Resend SDK doesn't throw on API-level failures (invalid key,
  // unverified sender, etc.) — it returns { error } instead. Without this
  // check, a failed send would be silently reported as a success.
  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

import { Resend } from "resend";
import { getDictionary } from "./dictionaries";

export type ContactPayload = {
  need: string;
  deadline?: string;
  budget?: string;
  message?: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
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

  // The email is always written in Catalan, whatever language the visitor used.
  const form = getDictionary("ca").contact.form;
  const lookup = (group: Record<string, string>, key?: string) => (key ? group[key] ?? key : undefined);

  const needLabel = lookup(form.options.need, data.need) ?? data.need;

  const rows: [string, string | undefined][] = [
    ["Què necessita", needLabel],
    ["Termini", lookup(form.options.deadline, data.deadline)],
    ["Pressupost", lookup(form.options.budget, data.budget)],
    ["Nom", data.name],
    ["Email", data.email],
    ["Empresa", data.company],
    ["Telèfon", data.phone],
  ];

  const list = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value as string)}</p>`)
    .join("");

  const html = `
    <h2>Nou brief des del portafoli</h2>
    ${list}
    ${data.message ? `<p><strong>Descripció:</strong><br/>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>` : ""}
  `;

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `Nou brief: ${needLabel} — ${data.name}`,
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

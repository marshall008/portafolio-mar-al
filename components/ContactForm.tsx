"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { BUDGET_KEYS, DEADLINE_KEYS, NEED_KEYS, isOneOf } from "@/lib/constants";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

type FormState = {
  need: string;
  deadline: string;
  budget: string;
  message: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  /** Honeypot: hidden from people, filled in by bots. */
  website: string;
};

const EMPTY_FORM: FormState = {
  need: "",
  deadline: "",
  budget: "",
  message: "",
  name: "",
  email: "",
  company: "",
  phone: "",
  website: "",
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "need", string>>;

export default function ContactForm({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const t = dict.contact.form;
  const opt = t.options;

  function validate(values: FormState): Errors {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = t.errors.name;
    if (!EMAIL_RE.test(values.email.trim())) next.email = t.errors.email;
    if (!isOneOf(NEED_KEYS, values.need)) next.need = t.errors.need;
    return next;
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setFormError(null);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.errors) {
          setErrors({
            name: data.errors.name ? t.errors.name : undefined,
            email: data.errors.email ? t.errors.email : undefined,
            need: data.errors.need ? t.errors.need : undefined,
          });
        }
        setFormError(t.errors.generic);
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm(EMPTY_FORM);
    } catch {
      setFormError(t.errors.generic);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="glow-ring glow-ring--soft rounded-2xl">
        <div
          data-glow
          className="rounded-2xl bg-surface-container p-6 md:p-10 text-on-surface flex flex-col gap-4"
        >
          <h3 className="font-display text-3xl uppercase text-primary">{t.successTitle}</h3>
          <p className="font-body text-body-md text-on-surface-variant">{t.successBody}</p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 self-start font-label text-label uppercase text-primary border-b-2 border-primary pb-1 hover:text-on-surface hover:border-on-surface transition-all"
          >
            {t.sendAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="glow-ring glow-ring--soft rounded-2xl">
    <form
      onSubmit={handleSubmit}
      noValidate
      data-glow
      className="rounded-2xl bg-surface-container p-6 md:p-10 text-on-surface flex flex-col gap-10 md:gap-12"
    >
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => updateField("website", e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        hidden
        style={{ display: "none" }}
      />

      <Section number="01" title={t.detailsTitle}>
        <Field
          label={t.need}
          error={errors.need}
          input={
            <select
              value={form.need}
              onChange={(e) => updateField("need", e.target.value)}
              className={inputClass(!!errors.need)}
            >
              <option value="" disabled>
                {t.selectPlaceholder}
              </option>
              {NEED_KEYS.map((key) => (
                <option key={key} value={key}>
                  {opt.need[key]}
                </option>
              ))}
            </select>
          }
        />

        <Field
          label={t.deadline}
          input={
            <select
              value={form.deadline}
              onChange={(e) => updateField("deadline", e.target.value)}
              className={inputClass(false)}
            >
              <option value="">{t.selectPlaceholder}</option>
              {DEADLINE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {opt.deadline[key]}
                </option>
              ))}
            </select>
          }
        />

        <Field
          label={t.budget}
          input={
            <select
              value={form.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              className={inputClass(false)}
            >
              <option value="">{t.selectPlaceholder}</option>
              {BUDGET_KEYS.map((key) => (
                <option key={key} value={key}>
                  {opt.budget[key]}
                </option>
              ))}
            </select>
          }
        />
      </Section>

      <Section number="02" title={t.storyTitle}>
        <Field
          label={t.message}
          input={
            <textarea
              placeholder={t.messagePlaceholder}
              rows={5}
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              className={`${inputClass(false)} resize-none`}
            />
          }
        />
      </Section>

      <Section number="03" title={t.contactTitle}>
        <Field
          label={t.name}
          error={errors.name}
          input={
            <input
              type="text"
              autoComplete="name"
              placeholder={t.namePlaceholder}
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className={inputClass(!!errors.name)}
            />
          }
        />
        <Field
          label={t.email}
          error={errors.email}
          input={
            <input
              type="email"
              autoComplete="email"
              placeholder={t.emailPlaceholder}
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={inputClass(!!errors.email)}
            />
          }
        />
        <Field
          label={t.company}
          input={
            <input
              type="text"
              autoComplete="organization"
              placeholder={t.companyPlaceholder}
              value={form.company}
              onChange={(e) => updateField("company", e.target.value)}
              className={inputClass(false)}
            />
          }
        />
        <Field
          label={t.phone}
          input={
            <input
              type="tel"
              autoComplete="tel"
              placeholder={t.phonePlaceholder}
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className={inputClass(false)}
            />
          }
        />
      </Section>

      {formError && (
        <p className="font-label text-label text-error" role="alert">
          {formError}
        </p>
      )}

      <p className="font-label text-[11px] text-on-surface-variant">
        {t.consentPrefix}{" "}
        <Link
          href={`/${locale}/privacy`}
          className="underline underline-offset-2 hover:text-primary transition-colors"
        >
          {t.consentLinkLabel}
        </Link>
        .
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-primary text-on-primary hover:bg-secondary font-display font-black text-2xl md:text-3xl uppercase py-5 md:py-6 px-8 transition-colors duration-300 flex justify-between items-center w-full group disabled:opacity-60"
      >
        {status === "loading" ? t.sending : t.send}
        <ArrowRightIcon className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
      </button>
    </form>
    </div>
  );
}

function Section({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-8">
      <p className="flex items-baseline gap-3 border-b border-white/15 pb-3 font-label text-label uppercase text-on-surface-variant">
        <span className="text-primary">{number}</span>
        {title}
      </p>
      {children}
    </div>
  );
}

function Field({
  label,
  error,
  input,
}: {
  label: string;
  error?: string;
  input: ReactNode;
}) {
  return (
    <div className="relative group">
      <label className="font-label text-label uppercase text-on-surface font-bold block mb-2 transition-colors group-focus-within:text-primary">
        {label}
      </label>
      {input}
      {error && (
        <p className="mt-2 font-label text-[11px] text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full bg-transparent border-b-2 ${
    hasError ? "border-error" : "border-white/30"
  } py-2 font-body text-body-lg focus:outline-none focus:border-primary transition-colors placeholder:text-surface-dim [&>option]:bg-[#101012] [&>option]:text-[#f5f5f4]`;
}

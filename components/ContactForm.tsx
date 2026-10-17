"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { SERVICE_KEYS, isServiceKey } from "@/lib/constants";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  company: string;
};

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  company: "",
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const t = dict.contact.form;

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) next.name = t.errors.name;
    if (!EMAIL_RE.test(values.email.trim())) next.email = t.errors.email;
    if (values.phone.trim().length < 6) next.phone = t.errors.phone;
    if (!isServiceKey(values.service)) next.service = t.errors.service;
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
            phone: data.errors.phone ? t.errors.phone : undefined,
            service: data.errors.service ? t.errors.service : undefined,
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
      <div className="bg-surface-container border border-white/10 p-6 md:p-10 text-on-surface flex flex-col gap-4">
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
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface-container border border-white/10 p-6 md:p-10 text-on-surface flex flex-col gap-8 md:gap-10"
    >
      <input
        type="text"
        name="hp_field"
        value={form.company}
        onChange={(e) => updateField("company", e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        hidden
        style={{ display: "none" }}
      />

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
        label={t.phone}
        error={errors.phone}
        input={
          <input
            type="tel"
            autoComplete="tel"
            placeholder={t.phonePlaceholder}
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className={inputClass(!!errors.phone)}
          />
        }
      />

      <Field
        label={t.service}
        error={errors.service}
        input={
          <select
            value={form.service}
            onChange={(e) => updateField("service", e.target.value)}
            className={inputClass(!!errors.service)}
          >
            <option value="" disabled>
              {t.servicePlaceholder}
            </option>
            {SERVICE_KEYS.map((key) => (
              <option key={key} value={key}>
                {dict.services[key]}
              </option>
            ))}
          </select>
        }
      />

      <Field
        label={t.message}
        error={undefined}
        input={
          <textarea
            placeholder={t.messagePlaceholder}
            rows={3}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className={`${inputClass(false)} resize-none`}
          />
        }
      />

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
        className="bg-primary text-on-primary hover:bg-on-surface font-display font-black text-2xl md:text-3xl uppercase py-5 md:py-6 px-8 transition-colors duration-300 flex justify-between items-center w-full mt-2 group disabled:opacity-60"
      >
        {status === "loading" ? t.sending : t.send}
        <ArrowRightIcon className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  input,
}: {
  label: string;
  error?: string;
  input: React.ReactNode;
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

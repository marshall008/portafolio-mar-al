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

  const problems = [errors.name, errors.need, errors.email].filter(Boolean) as string[];

  return (
    <div className="glow-ring glow-ring--soft rounded-2xl">
      <form
        onSubmit={handleSubmit}
        noValidate
        data-glow
        className="rounded-2xl bg-surface-container p-6 md:p-10 text-on-surface flex flex-col gap-8 md:gap-10"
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

        {/* The form reads as one sentence; each blank is a field. */}
        <div className="font-display text-2xl md:text-[2rem] font-bold leading-[1.75] md:leading-[1.8]">
          <p>
            {t.greeting}{" "}
            <Blank
              label={t.greeting}
              error={!!errors.name}
              value={form.name}
              placeholder={t.namePlaceholder}
              autoComplete="name"
              onChange={(v) => updateField("name", v)}
            />{" "}
            {t.companyLead}{" "}
            <span className="whitespace-nowrap">
              <Blank
                label={t.companyLead}
                value={form.company}
                placeholder={t.companyPlaceholder}
                autoComplete="organization"
                onChange={(v) => updateField("company", v)}
              />
              .
            </span>
          </p>
          <p>
            {t.needLead}{" "}
            <Choice
              label={t.needLead}
              error={!!errors.need}
              value={form.need}
              placeholder={t.needPlaceholder}
              onChange={(v) => updateField("need", v)}
              options={NEED_KEYS.map((key) => [key, opt.need[key]])}
            />{" "}
            {t.deadlineLead}{" "}
            <span className="whitespace-nowrap">
              <Choice
                label={t.deadlineLead}
                value={form.deadline}
                placeholder={t.deadlinePlaceholder}
                onChange={(v) => updateField("deadline", v)}
                options={DEADLINE_KEYS.map((key) => [key, opt.deadline[key]])}
              />
              .
            </span>
          </p>
          <p>
            {t.budgetLead}{" "}
            <span className="whitespace-nowrap">
              <Choice
                label={t.budgetLead}
                value={form.budget}
                placeholder={t.budgetPlaceholder}
                onChange={(v) => updateField("budget", v)}
                options={BUDGET_KEYS.map((key) => [key, opt.budget[key]])}
              />
              .
            </span>
          </p>
        </div>

        <label className="flex flex-col gap-3">
          <span className="font-display text-2xl md:text-[2rem] font-bold leading-tight">
            {t.messageLead}
          </span>
          <textarea
            placeholder={t.messagePlaceholder}
            rows={5}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="w-full resize-none rounded-xl border border-white/15 bg-black/20 p-4 font-body text-body-lg placeholder:text-surface-dim focus:border-primary focus:outline-none transition-colors"
          />
        </label>

        <p className="font-display text-2xl md:text-[2rem] font-bold leading-[1.75] md:leading-[1.8]">
          {t.contactLead}{" "}
          <Blank
            label={t.contactLead}
            type="email"
            error={!!errors.email}
            value={form.email}
            placeholder={t.emailPlaceholder}
            autoComplete="email"
            onChange={(v) => updateField("email", v)}
          />{" "}
          {t.phoneLead}{" "}
          <span className="whitespace-nowrap">
            <Blank
              label={t.phoneLead}
              type="tel"
              value={form.phone}
              placeholder={t.phonePlaceholder}
              autoComplete="tel"
              onChange={(v) => updateField("phone", v)}
            />
            .
          </span>
        </p>

        {(problems.length > 0 || formError) && (
          <ul className="flex flex-col gap-1 font-label text-label text-error" role="alert">
            {problems.map((message) => (
              <li key={message}>{message}</li>
            ))}
            {formError && <li>{formError}</li>}
          </ul>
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

const blankClass = (error: boolean) =>
  `inline-block max-w-full bg-transparent border-b-2 px-1 align-baseline font-display font-bold text-primary placeholder:text-on-surface-variant/50 focus:outline-none transition-colors ${
    error ? "border-error" : "border-primary/50 focus:border-primary"
  }`;

/** A text blank inside the sentence, sized to what is typed (or to its placeholder). */
function Blank({
  label,
  value,
  placeholder,
  onChange,
  type = "text",
  autoComplete,
  error = false,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  error?: boolean;
}): ReactNode {
  const width = Math.max(value.length, placeholder.length, 6);
  return (
    <input
      type={type}
      aria-label={label}
      aria-invalid={error}
      autoComplete={autoComplete}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ width: `calc(${width}ch + 0.6em)` }}
      className={blankClass(error)}
    />
  );
}

/** A drop-down blank inside the sentence. */
function Choice({
  label,
  value,
  placeholder,
  onChange,
  options,
  error = false,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  options: [string, string][];
  error?: boolean;
}): ReactNode {
  return (
    <select
      aria-label={label}
      aria-invalid={error}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${blankClass(error)} cursor-pointer [&>option]:bg-[#101012] [&>option]:text-[#f5f5f4] [&>option]:font-body ${
        value === "" ? "text-on-surface-variant/70" : ""
      }`}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map(([key, text]) => (
        <option key={key} value={key}>
          {text}
        </option>
      ))}
    </select>
  );
}

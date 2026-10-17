"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const STORAGE_KEY = "consent-accepted";

export default function ConsentBanner({
  locale,
  dict,
}: {
  locale: Locale;
  dict: { message: string; accept: string; policyLabel: string };
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      setVisible(true);
    }
  }, []);

  function accept() {
    window.localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div data-lenis-prevent className="fixed bottom-4 inset-x-4 md:inset-x-auto md:right-6 md:bottom-6 md:max-w-md z-[60] bg-surface-container-high border border-white/15 p-5 md:p-6 flex flex-col gap-4">
      <p className="font-body text-body-md text-on-surface-variant">
        {dict.message}{" "}
        <Link
          href={`/${locale}/privacy`}
          className="text-on-surface underline underline-offset-2 hover:text-primary transition-colors"
        >
          {dict.policyLabel}
        </Link>
      </p>
      <button
        type="button"
        onClick={accept}
        className="bg-primary hover:bg-on-surface text-on-primary font-label text-label uppercase py-3 px-8 transition-colors"
      >
        {dict.accept}
      </button>
    </div>
  );
}

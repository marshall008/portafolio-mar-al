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
    <div className="fixed bottom-0 inset-x-0 z-[60] bg-on-surface text-surface px-edge-mobile md:px-edge-desktop py-5 md:py-6 border-t-4 border-primary">
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-10 max-w-5xl mx-auto">
        <p className="font-body text-body-md text-surface-dim flex-1">
          {dict.message}{" "}
          <Link
            href={`/${locale}/privacy`}
            className="underline underline-offset-2 hover:text-primary-dim transition-colors"
          >
            {dict.policyLabel}
          </Link>
        </p>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 bg-primary hover:bg-secondary text-on-primary font-label text-label uppercase py-3 px-8 transition-colors w-full md:w-auto"
        >
          {dict.accept}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useSyncExternalStore } from "react";

const TIME_ZONE = "Europe/Madrid";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 10_000);
  return () => clearInterval(id);
}

/** Live clock for the designer's time zone. Empty on the server, so it never mismatches. */
export default function LocalTime({ locale, label }: { locale: string; label: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat(locale, {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZoneName: "short",
      }).format(new Date()),
    () => ""
  );

  return (
    <p className="font-label text-label uppercase text-on-surface-variant" aria-live="off">
      {label} <span className="tabular-nums text-on-surface">{time || "--:--"}</span>
    </p>
  );
}

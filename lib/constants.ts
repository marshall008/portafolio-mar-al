export const SERVICE_KEYS = ["brand", "sports", "editorial", "web"] as const;

export type ServiceKey = (typeof SERVICE_KEYS)[number];

export function isServiceKey(value: string): value is ServiceKey {
  return (SERVICE_KEYS as readonly string[]).includes(value);
}

export const WORK_SECTIONS = ["branding", "sports", "web"] as const;

export type WorkSection = (typeof WORK_SECTIONS)[number];

export function isWorkSection(value: unknown): value is WorkSection {
  return (WORK_SECTIONS as readonly unknown[]).includes(value);
}

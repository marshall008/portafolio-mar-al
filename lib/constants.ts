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

export const NEED_KEYS = [...SERVICE_KEYS, "other"] as const;
export type NeedKey = (typeof NEED_KEYS)[number];

export const DEADLINE_KEYS = ["lt2w", "w2to4", "m1to2", "flexible"] as const;
export type DeadlineKey = (typeof DEADLINE_KEYS)[number];

export const BUDGET_KEYS = ["b1", "b2", "b3", "b4", "unknown"] as const;
export type BudgetKey = (typeof BUDGET_KEYS)[number];

/** True when `value` is one of the allowed `keys` (used to validate select inputs). */
export function isOneOf<T extends string>(keys: readonly T[], value: unknown): value is T {
  return typeof value === "string" && (keys as readonly string[]).includes(value);
}

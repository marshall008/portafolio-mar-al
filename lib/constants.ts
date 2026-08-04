export const SERVICE_KEYS = ["brand", "sports", "editorial", "web"] as const;

export type ServiceKey = (typeof SERVICE_KEYS)[number];

export function isServiceKey(value: string): value is ServiceKey {
  return (SERVICE_KEYS as readonly string[]).includes(value);
}

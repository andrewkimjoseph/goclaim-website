/** Last UTC day when public GoClaims still run for every account. */
export const LAST_PUBLIC_GOCLAIM_UTC_DATE = "2026-12-31";

export function isPublicGoClaimPeriod(now: Date = new Date()): boolean {
  return now.toISOString().slice(0, 10) <= LAST_PUBLIC_GOCLAIM_UTC_DATE;
}

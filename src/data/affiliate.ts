/**
 * Single source of truth for affiliate tracking URLs.
 * Paste real DramaCPS / RS Boost links here.
 * Do NOT alter tracking query params once live.
 * Do NOT wrap links in a custom redirect layer.
 */

export const AFFILIATE_KEYS = [
  'dramabox',
  'reelshort',
  'netshort',
  'shortmax',
  'goodshort',
] as const;

export type AffiliateKey = (typeof AFFILIATE_KEYS)[number];

const PLACEHOLDER_HOST = 'REPLACE_WITH_DRAMACPS_TRACKING_LINK';

/** Paste real tracking URLs here. Keys must match apps.ts affiliateKey values. */
export const affiliateLinks: Record<AffiliateKey, string> = {
  // DramaCPS drama-level tracking links (homepage links not provided by platform).
  // Source: DramaCPS material library, captured 2026-11-13.
  // NEVER modify any parameter of these URLs.
  dramabox: 'https://r.reelsgo.tv/p0yfHS2cSUpl',
  reelshort: 'https://r.reelsgo.tv/r14565GNbbzG',
  netshort: 'https://r.reelsgo.tv/rRlVMqdsSd8Q',
  shortmax: `https://${PLACEHOLDER_HOST}/shortmax`,
  goodshort: `https://${PLACEHOLDER_HOST}/goodshort`,
};

export function isAffiliateKey(key: string): key is AffiliateKey {
  return (AFFILIATE_KEYS as readonly string[]).includes(key);
}

export function getAffiliateUrl(key: string): string {
  if (!isAffiliateKey(key)) {
    throw new Error(`Unknown affiliate key: "${key}". Add it in src/data/affiliate.ts`);
  }
  return affiliateLinks[key];
}

/** True when a real (non-placeholder) tracking URL has been pasted. */
export function isAffiliateConfigured(key: string): boolean {
  if (!isAffiliateKey(key)) return false;
  return !affiliateLinks[key].includes(PLACEHOLDER_HOST);
}

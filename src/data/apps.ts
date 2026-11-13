/**
 * Central app catalog. Pages render from this file so price/score updates
 * only need to happen in one place.
 *
 * Price / coin / subscription figures are in-app measurements captured from
 * the US App Store on 13 November 2026. Re-verify before each re-publish.
 */

export type ScoreKey = 'price' | 'content' | 'freePath' | 'paywallTrap';

export interface AppScores {
  price: number;
  content: number;
  freePath: number;
  paywallTrap: number;
}

export interface ShortDramaApp {
  slug: string;
  name: string;
  /** Short ranking label, e.g. "Best overall" */
  shortLabel: string;
  tagline: string;
  website: string;
  platforms: Array<'iOS' | 'Android' | 'Web'>;
  /** Must match a key in src/data/affiliate.ts */
  affiliateKey: string;
  weeklyPriceUsd: number | null;
  monthlyPriceUsd: number | null;
  coinPackFromUsd: number | null;
  commissionNote: string;
  scores: AppScores;
  pros: string[];
  cons: string[];
  tags: string[];
  /** Fallback letter-tile background when iconSrc is missing */
  iconBg: string;
  /** Optional app icon under /public (e.g. /images/apps/dramabox.png) */
  iconSrc?: string;
  bestFor: string;
  /** Public ranking score shown on cards (out of 10), topdrama-style */
  displayScore: number;
  rank: number;
  featured: boolean;
}

export const SCORE_LABELS: Record<ScoreKey, string> = {
  price: 'Price',
  content: 'Library',
  freePath: 'Free path',
  paywallTrap: 'Paywall fairness',
};

export function overallScore(scores: AppScores): number {
  const values = Object.values(scores);
  const avg = values.reduce((sum, n) => sum + n, 0) / values.length;
  return Math.round(avg * 10) / 10;
}

/** Prefer curated displayScore; fall back to averaged 1–5 scores × 2. */
export function scoreOutOfTen(appOrScores: ShortDramaApp | AppScores): number {
  if ('displayScore' in appOrScores) return appOrScores.displayScore;
  return Math.round(overallScore(appOrScores) * 2 * 10) / 10;
}

export function ratingLabel(score10: number): string {
  if (score10 >= 9.5) return 'Exceptional';
  if (score10 >= 8.8) return 'Excellent';
  if (score10 >= 8.0) return 'Great';
  if (score10 >= 7.0) return 'Good';
  return 'Fair';
}

export function platformTag(platforms: ShortDramaApp['platforms']): string {
  const map: Record<string, string> = {
    iOS: 'iPhone',
    Android: 'Android',
    Web: 'web player',
  };
  return platforms.map((p) => map[p] ?? p).join(' · ');
}

export const apps: ShortDramaApp[] = [
  {
    slug: 'dramabox',
    name: 'DramaBox',
    shortLabel: 'Best overall',
    tagline: 'Fast-paced vertical dramas with frequent new releases.',
    website: 'https://www.dramabox.com',
    platforms: ['iOS', 'Android', 'Web'],
    affiliateKey: 'dramabox',
    weeklyPriceUsd: 16.99,
    monthlyPriceUsd: null,
    coinPackFromUsd: 4.99,
    commissionNote: '65% via DramaCPS (verify live rate)',
    scores: { price: 5, content: 5, freePath: 4, paywallTrap: 3 },
    pros: [
      '6 free episodes before the paywall (tested Nov 2026)',
      'Largest catalogue in the category — 16,000+ series claimed in-app',
      'Cheapest coin tier works out to about $0.37 per episode',
    ],
    cons: [
      '50 coins per episode: a 60-episode series costs $22–30 in packs',
      '$16.99/week plan auto-renews and is non-refundable once used',
      'Reward coins are consumed automatically when your balance runs short',
    ],
    tags: ['6 free episodes', 'Largest catalogue'],
    iconBg: '#7c3aed',
    iconSrc: '/images/apps/dramabox.png',
    bestFor: 'Heavy viewers who finish 40+ episodes a week',
    displayScore: 8.6,
    rank: 1,
    featured: true,
  },
  {
    slug: 'reelshort',
    name: 'ReelShort',
    shortLabel: 'Best English originals',
    tagline: 'Polished originals and strong mobile playback experience.',
    website: 'https://www.reelshort.com',
    platforms: ['iOS', 'Android'],
    affiliateKey: 'reelshort',
    weeklyPriceUsd: 11.99,
    monthlyPriceUsd: null,
    coinPackFromUsd: 4.99,
    commissionNote: '45% via DramaCPS now; RS Boost later',
    scores: { price: 3, content: 5, freePath: 3, paywallTrap: 2 },
    pros: [
      'Cheapest intro week in the category: $11.99 VIP unlocks every episode',
      'VIP Gems daily drop can fund free 1-day VIP passes',
      'Catalogue now spans romance, high fantasy, and an anime shelf',
    ],
    cons: [
      '60 coins an episode makes coin-only viewing pricier than DramaBox',
      'Weekly VIP jumps from $11.99 to $22.99 after the first week',
      'Reward coins can expire, and purchases are non-refundable',
    ],
    tags: ['$11.99 intro week', 'Free VIP days via Gems'],
    iconBg: '#8b5cf6',
    iconSrc: '/images/apps/reelshort.png',
    bestFor: 'Daily viewers who will subscribe instead of buying coins',
    displayScore: 8.4,
    rank: 2,
    featured: true,
  },
  {
    slug: 'netshort',
    name: 'NetShort',
    shortLabel: 'Best free path',
    tagline: 'The strongest free-to-watch economy: per-episode ad unlock, daily VIP lottery, and the widest genre shelf.',
    website: 'https://www.netshort.com',
    platforms: ['iOS', 'Android'],
    affiliateKey: 'netshort',
    weeklyPriceUsd: 15.99,
    monthlyPriceUsd: null,
    coinPackFromUsd: 9.99,
    commissionNote: '55% via DramaCPS (verify live rate)',
    scores: { price: 2, content: 4, freePath: 5, paywallTrap: 3 },
    pros: [
      'Only app that unlocks a locked episode by watching 2 ads',
      'Daily Lucky Spin can win a 3-day or even 1-month VIP pass',
      'Steady $19.99 weekly VIP with no step-up cliff; $149.99 annual',
    ],
    cons: [
      'Most expensive coins in the category: 98 per episode, ~$0.65 at the best rate',
      'No visible $4.99 sampler pack; smallest pack shown was $9.99',
      'The free path is a heavy task loop — you pay with time and ads',
    ],
    tags: ['Watch free with ads', 'Daily VIP lottery spin'],
    iconBg: '#a78bfa',
    iconSrc: '/images/apps/netshort.png',
    bestFor: 'Non-payers who will grind tasks and ads instead of spending',
    displayScore: 8.1,
    rank: 3,
    featured: true,
  },
  {
    slug: 'shortmax',
    name: 'ShortMax',
    shortLabel: 'Cheapest sampler pack',
    tagline: 'The $3.49 pack is the cheapest trial in short drama — but the $19.99 weekly pass has no intro discount and bonuses expire in 5 days.',
    website: 'https://www.shortmax.tv',
    platforms: ['iOS', 'Android'],
    affiliateKey: 'shortmax',
    weeklyPriceUsd: 19.99,
    monthlyPriceUsd: null,
    coinPackFromUsd: 3.49,
    commissionNote: 'Via DramaCPS (verify live rate)',
    scores: { price: 4, content: 3, freePath: 2, paywallTrap: 3 },
    pros: [
      'Cheapest sampler pack in the category: $3.49 for 700 coins (~$0.25 an episode)',
      'Flat $19.99 weekly with no renewal step-up — the banner price is the real price',
      'Watch-time rewards pay up to 120 bonus a day',
    ],
    cons: [
      'No intro discount: the $19.99 weekly pass breaks even only at ~48 episodes a week',
      'Bonus expires after 5 days — the shortest validity we have measured',
      'Bigger coin packs get worse per episode: $0.42–0.50 versus DramaBox $0.37',
    ],
    tags: ['$3.49 sampler', 'No intro discount'],
    iconBg: '#6d28d9',
    iconSrc: '/images/apps/shortmax.png',
    bestFor: 'First-timers testing the format with the smallest possible spend',
    displayScore: 7.5,
    rank: 5,
    featured: true,
  },
  {
    slug: 'goodshort',
    name: 'GoodShort',
    shortLabel: 'Cheapest annual plan',
    tagline: 'DramaBox-style coin economics with the best subscription ladder: 3-week intro, $18.99 steady, $129.99 yearly.',
    website: 'https://www.goodshort.com',
    platforms: ['iOS', 'Android'],
    affiliateKey: 'goodshort',
    weeklyPriceUsd: 11.99,
    monthlyPriceUsd: null,
    coinPackFromUsd: 4.99,
    commissionNote: '65% via DramaCPS (verify live rate)',
    scores: { price: 5, content: 3, freePath: 1, paywallTrap: 2 },
    pros: [
      'Cheapest annual VIP in the category: $129.99 (~$2.50/week)',
      '$11.99 intro weekly runs for 3 weeks, not 1',
      'Same 50-coin episodes as DramaBox with rotating bonus promos on big packs',
    ],
    cons: [
      'Weakest free path tested: ~50 bonus a day, social follows pay 1, VIP machine is paywalled',
      'Two price ladders (Web Pay vs In-app Pay) make checkout confusing',
      'Small coin packs carry thin bonuses — $9.99 buys fewer episodes than DramaBox',
    ],
    tags: ['$129.99 annual VIP', '3-week intro offer'],
    iconBg: '#5b21b6',
    iconSrc: '/images/apps/goodshort.png',
    bestFor: 'Subscribers and annual-plan buyers',
    displayScore: 7.8,
    rank: 4,
    featured: true,
  },
];

export function getAppBySlug(slug: string): ShortDramaApp | undefined {
  return apps.find((app) => app.slug === slug);
}

export function getRankedApps(): ShortDramaApp[] {
  return [...apps].sort((a, b) => a.rank - b.rank);
}

export function getFeaturedApps(): ShortDramaApp[] {
  return getRankedApps().filter((app) => app.featured);
}

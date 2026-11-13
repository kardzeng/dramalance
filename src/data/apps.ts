/**
 * Central app catalog. Pages render from this file so price/score updates
 * only need to happen in one place.
 *
 * Price / coin / subscription fields are placeholders — verify against
 * each app's official site before publishing.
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
  /** Placeholder icon background (no official logos as brand assets) */
  iconBg: string;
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
    scores: { price: 3, content: 5, freePath: 3, paywallTrap: 2 },
    pros: [
      '6 free episodes before the paywall (tested Nov 2026)',
      'Largest catalogue in the category — 16,000+ series claimed in-app',
      'Cheapest coin tier works out to about $0.37 per episode',
    ],
    cons: [
      '50 coins per episode: a 60-episode series costs $22–40',
      '$16.99/week plan auto-renews and is non-refundable once used',
      'Reward coins are consumed automatically when your balance runs short',
    ],
    tags: ['6 free episodes', 'Largest catalogue'],
    iconBg: '#7c3aed',
    bestFor: 'Heavy viewers who finish 40+ episodes a week',
    displayScore: 9.8,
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
    scores: { price: 3, content: 4, freePath: 3, paywallTrap: 3 },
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
    bestFor: 'Daily viewers who will subscribe instead of buying coins',
    displayScore: 9.6,
    rank: 2,
    featured: true,
  },
  {
    slug: 'netshort',
    name: 'NetShort',
    shortLabel: 'Best value',
    tagline: 'Budget-friendly short dramas with a lighter paywall feel.',
    website: 'https://www.netshort.com',
    platforms: ['iOS', 'Android'],
    affiliateKey: 'netshort',
    weeklyPriceUsd: 9.99,
    monthlyPriceUsd: 29.99,
    coinPackFromUsd: 0.99,
    commissionNote: 'Via DramaCPS (verify live rate)',
    scores: { price: 4, content: 3, freePath: 4, paywallTrap: 4 },
    pros: [
      'Often cheaper entry pricing than top rivals',
      'More room to sample before heavy spending',
      'Decent mix of romance and suspense titles',
    ],
    cons: [
      'Smaller hit catalog than DramaBox / ReelShort',
      'App store ratings and availability vary by region',
    ],
    tags: ['Lower entry price', 'Friendlier free path'],
    iconBg: '#a78bfa',
    bestFor: 'Price-sensitive viewers testing the short-drama format',
    displayScore: 9.4,
    rank: 3,
    featured: true,
  },
  {
    slug: 'shortmax',
    name: 'ShortMax',
    shortLabel: 'Best for binge scrolling',
    tagline: 'High-volume feeds aimed at binge sessions.',
    website: 'https://www.shortmax.tv',
    platforms: ['iOS', 'Android'],
    affiliateKey: 'shortmax',
    weeklyPriceUsd: 14.99,
    monthlyPriceUsd: null,
    coinPackFromUsd: 0.99,
    commissionNote: 'Via DramaCPS (verify live rate)',
    scores: { price: 3, content: 4, freePath: 3, paywallTrap: 3 },
    pros: [
      'Feed-style browsing that suits mobile binge habits',
      'Competitive coin packs on promotions',
      'Growing English-title slate',
    ],
    cons: [
      'Discovery quality varies; hits sit next to filler',
      'Pricing details change often — verify before buying',
    ],
    tags: ['Feed-style browse', 'Promo coin packs'],
    iconBg: '#6d28d9',
    bestFor: 'Mobile users who scroll and sample many titles quickly',
    displayScore: 9.2,
    rank: 4,
    featured: true,
  },
  {
    slug: 'goodshort',
    name: 'GoodShort',
    shortLabel: 'Best for romance fans',
    tagline: 'Romance-heavy shorts with frequent coin promotions.',
    website: 'https://www.goodshort.com',
    platforms: ['iOS', 'Android'],
    affiliateKey: 'goodshort',
    weeklyPriceUsd: 19.99,
    monthlyPriceUsd: 49.99,
    coinPackFromUsd: 0.99,
    commissionNote: 'Via DramaCPS (verify live rate)',
    scores: { price: 2, content: 4, freePath: 3, paywallTrap: 2 },
    pros: [
      'Strong romance / fantasy catalog for the niche',
      'Frequent in-app promotions on coin packs',
      'Simple UI for first-time short-drama users',
    ],
    cons: [
      'Paywall can interrupt mid-arc hard',
      'Subscription value depends heavily on how much you watch',
    ],
    tags: ['Romance-heavy', 'Frequent promos'],
    iconBg: '#5b21b6',
    bestFor: 'Romance fans who already expect to unlock episodes',
    displayScore: 9.0,
    rank: 5,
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

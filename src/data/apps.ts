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
  bestFor: string;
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

export const apps: ShortDramaApp[] = [
  {
    slug: 'dramabox',
    name: 'DramaBox',
    tagline: 'Fast-paced vertical dramas with frequent new releases.',
    website: 'https://www.dramabox.com',
    platforms: ['iOS', 'Android', 'Web'],
    affiliateKey: 'dramabox',
    weeklyPriceUsd: 19.99,
    monthlyPriceUsd: null,
    coinPackFromUsd: 0.99,
    commissionNote: 'Via DramaCPS (verify live rate)',
    scores: { price: 3, content: 5, freePath: 3, paywallTrap: 2 },
    pros: [
      'Large rotating library of vertical short dramas',
      'Regular new title drops',
      'Available on iOS, Android, and web',
    ],
    cons: [
      'Coin / unlock pricing can feel aggressive mid-episode',
      'Weekly plans add up quickly without careful use',
    ],
    bestFor: 'Viewers who want the widest short-drama catalog',
    rank: 1,
    featured: true,
  },
  {
    slug: 'reelshort',
    name: 'ReelShort',
    tagline: 'Polished originals and strong mobile playback experience.',
    website: 'https://www.reelshort.com',
    platforms: ['iOS', 'Android'],
    affiliateKey: 'reelshort',
    weeklyPriceUsd: 19.99,
    monthlyPriceUsd: 39.99,
    coinPackFromUsd: 1.99,
    commissionNote: 'DramaCPS now; RS Boost later',
    scores: { price: 3, content: 4, freePath: 3, paywallTrap: 3 },
    pros: [
      'High production quality on flagship titles',
      'Clearer subscription options than some rivals',
      'Strong brand recognition in English markets',
    ],
    cons: [
      'Free episodes are limited before coin unlocks',
      'Weekly subscription is easy to forget to cancel',
    ],
    bestFor: 'Users who prefer polished originals over sheer volume',
    rank: 2,
    featured: true,
  },
  {
    slug: 'netshort',
    name: 'NetShort',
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
    bestFor: 'Price-sensitive viewers testing the short-drama format',
    rank: 3,
    featured: true,
  },
  {
    slug: 'shortmax',
    name: 'ShortMax',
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
    bestFor: 'Mobile users who scroll and sample many titles quickly',
    rank: 4,
    featured: true,
  },
  {
    slug: 'goodshort',
    name: 'GoodShort',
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
    bestFor: 'Romance fans who already expect to unlock episodes',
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

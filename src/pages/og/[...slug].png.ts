import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { buildOgSvg } from '@/lib/og';
import { site } from '@/data/site';

interface OgProps {
  title: string;
  eyebrow: string;
}

export const prerender = true;

export const getStaticPaths = (async () => {
  const reviews = await getCollection('reviews', ({ data }) => !data.draft);
  const compares = await getCollection('compares', ({ data }) => !data.draft);
  const guides = await getCollection('guides', ({ data }) => !data.draft);

  const staticPages: Array<{ slug: string } & OgProps> = [
    { slug: 'home', title: `Best Short Drama Apps — Ranked`, eyebrow: `${site.name} rankings` },
    { slug: 'reviews', title: 'Short Drama App Reviews', eyebrow: 'Review index' },
    { slug: 'compare', title: 'Short Drama App Comparisons', eyebrow: 'Compare index' },
    { slug: 'guides', title: 'Short Drama Guides', eyebrow: 'Guide index' },
    { slug: 'about', title: `About ${site.name}`, eyebrow: 'Methodology' },
    { slug: 'legal/disclosure', title: 'Affiliate Disclosure', eyebrow: 'Legal' },
    { slug: 'legal/privacy', title: 'Privacy Policy', eyebrow: 'Legal' },
    { slug: 'legal/cookies', title: 'Cookie Notice', eyebrow: 'Legal' },
  ];

  const reviewPages = reviews.map((entry) => ({
    slug: `reviews/${entry.id}`,
    title: entry.data.title,
    eyebrow: 'App review',
  }));

  const comparePages = compares.map((entry) => ({
    slug: `compare/${entry.id}`,
    title: entry.data.title,
    eyebrow: 'Comparison',
  }));

  const guidePages = guides.map((entry) => ({
    slug: `guides/${entry.id}`,
    title: entry.data.title,
    eyebrow: 'Guide',
  }));

  return [...staticPages, ...reviewPages, ...comparePages, ...guidePages].map((page) => ({
    params: { slug: page.slug },
    props: { title: page.title, eyebrow: page.eyebrow } satisfies OgProps,
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { title, eyebrow } = props as OgProps;
  const svg = buildOgSvg({ title, eyebrow });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(png, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};

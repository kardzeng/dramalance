import { escapeXml, wrapOgTitle } from '@/lib/seo';
import { site } from '@/data/site';

export interface OgCardInput {
  title: string;
  eyebrow?: string;
}

export function buildOgSvg({ title, eyebrow = 'Short drama rankings' }: OgCardInput): string {
  const lines = wrapOgTitle(title);
  const lineTspans = lines
    .map((line, index) => {
      const y = 250 + index * 64;
      return `<text x="72" y="${y}" fill="#ffffff" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="52" font-weight="700">${escapeXml(line)}</text>`;
    })
    .join('\n  ');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#4C1D95"/>
      <stop offset="0.55" stop-color="#6D28D9"/>
      <stop offset="1" stop-color="#1E1B4B"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1020" cy="120" r="180" fill="#A78BFA" fill-opacity="0.18"/>
  <circle cx="1080" cy="520" r="220" fill="#F472B6" fill-opacity="0.12"/>
  <text x="72" y="120" fill="#DDD6FE" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="28" font-weight="600">${escapeXml(eyebrow)}</text>
  ${lineTspans}
  <text x="72" y="540" fill="#C4B5FD" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" font-weight="600">${escapeXml(site.name)}</text>
  <text x="72" y="580" fill="#EDE9FE" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="24">${escapeXml(site.domain)}</text>
</svg>`;
}

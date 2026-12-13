import { createHash } from 'node:crypto';

export function renderSitemap(homepage, html, previous, now = new Date()) {
  const digest = createHash('sha256').update(html).digest('hex');
  const marker = `<!-- index.html sha256: ${digest} -->`;
  const location = `<loc>${homepage}</loc>`;
  const unchanged = previous.includes(marker) && previous.includes(location);
  const recorded = previous.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
  const lastmod = unchanged && recorded ? recorded : now.toISOString().slice(0, 10);

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${marker}
  <url>
    ${location}
    <lastmod>${lastmod}</lastmod>
  </url>
</urlset>
`;
}

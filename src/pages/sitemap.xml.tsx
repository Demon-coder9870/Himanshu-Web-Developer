import type { GetServerSideProps } from 'next';
import { SITE_URL, toIsoDate } from '@/lib/seo';
import { blogs } from './blog/index';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq: string;
  priority: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapXml(entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const lastmodTag = entry.lastmod
        ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`
        : '';
      return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>${lastmodTag}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const staticPages: SitemapEntry[] = [
    { loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE_URL}/about`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE_URL}/projects`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE_URL}/services`, changefreq: 'monthly', priority: '0.9' },
    { loc: `${SITE_URL}/resume`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE_URL}/blog`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${SITE_URL}/contact`, changefreq: 'monthly', priority: '0.7' },
  ];

  const blogEntries: SitemapEntry[] = blogs.map((post) => ({
    loc: `${SITE_URL}/blog/${post.slug}`,
    lastmod: toIsoDate(post.date)?.split('T')[0],
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const xml = buildSitemapXml([...staticPages, ...blogEntries]);

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=86400, stale-while-revalidate=43200'
  );
  res.write(xml);
  res.end();

  return { props: {} };
};

export default function Sitemap() {
  return null;
}

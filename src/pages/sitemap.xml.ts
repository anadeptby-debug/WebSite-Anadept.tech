import type { APIRoute } from 'astro';
import { pages } from '../lib/pages';
import { lurl } from '../lib/url';

// sitemap.xml: все страницы на двух языках с перекрёстными ссылками hreflang.
// lastmod не указываем: даты изменений не отслеживаются, выдумывать их нельзя.
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://anadept.tech');
  const abs = (lang: 'ru' | 'en', page: string) => new URL(lurl(lang, page ? `/${page}/` : '/'), origin).href;
  const entry = (lang: 'ru' | 'en', page: string) => `  <url>
    <loc>${abs(lang, page)}</loc>
    <xhtml:link rel="alternate" hreflang="ru" href="${abs('ru', page)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs('en', page)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs('ru', page)}"/>
  </url>`;
  const body = (['ru', 'en'] as const).flatMap((lang) => pages.map((p) => entry(lang, p))).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

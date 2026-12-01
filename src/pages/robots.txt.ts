import type { APIRoute } from 'astro';
import { url } from '../lib/url';

// robots.txt: сайт открыт для поисковиков и для ИИ-краулеров – нам нужно, чтобы ИИ-ответы нас находили.
// Закрыт только API воркера.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'YandexAdditional'];

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://anadept.tech');
  const lines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    ...AI_BOTS.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', 'Disallow: /api/', '']),
    `Sitemap: ${new URL(url('/sitemap.xml'), origin).href}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

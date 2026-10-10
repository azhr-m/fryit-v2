import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/business';

export const dynamic = 'force-static';

// A small local business benefits from being cited by AI answer engines,
// so these are allowed explicitly (remove any the client objects to).
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }, ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/' }))],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

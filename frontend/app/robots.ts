import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Crawlers that collect pages in bulk for training: every film page they open
// is rendered and stored on Vercel's free plan. Search engines stay welcome.
const BULK = [
  'GPTBot', 'ClaudeBot', 'anthropic-ai', 'GoogleOther', 'Google-Extended', 'CCBot', 'Bytespider', 'Amazonbot',
  'Applebot-Extended', 'meta-externalagent', 'cohere-ai', 'Diffbot', 'ImagesiftBot', 'omgili', 'Timpibot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: BULK, disallow: '/' },
      { userAgent: '*', allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

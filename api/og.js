import fs from 'node:fs';
import path from 'node:path';

const CANONICAL_ORIGIN = 'https://reformalliance.ng';
const DEFAULT_TITLE = 'The Reform Alliance — Reform Begins With Us';
const DEFAULT_DESCRIPTION =
  'The Reform Alliance is a Nigerian civic and leadership movement dedicated to empowering communities, promoting accountability, and inspiring positive change.';
const DEFAULT_FLYER = '/assets/aistudio/1796760639046_61dbdee1.jpg';

const BLOG_CATALOG = {
  'why-civic-discipline-must-precede-national-renewal': {
    slug: 'why-civic-discipline-must-precede-national-renewal',
    title: 'Why Civic Discipline Must Precede National Renewal — The Reform Alliance Blog',
    description:
      'Lasting national development does not start inside distant chambers; it begins with how ordinary citizens uphold standards in their neighbourhoods, schools, and local institutions.',
    image: '/src/assets/images/hero_civic_leaders_1796129908798.jpg',
    author: 'The Reform Alliance Editorial',
    publishDate: '2026-04-12',
    category: 'Civic Leadership',
  },
  'field-notes-kwara-goldmines-and-inclusive-local-growth': {
    slug: 'field-notes-kwara-goldmines-and-inclusive-local-growth',
    title: 'Field Notes: Kwara Goldmines & Inclusive Local Growth — The Reform Alliance Blog',
    description:
      'State-level wealth creation requires looking closely at under-mapped economic assets, artisan livelihoods, and transparent environmental stewardship.',
    image: '/src/assets/images/news_kwara_governance_1796129910256.jpg',
    author: 'Research & Policy Desk',
    publishDate: '2026-04-02',
    category: 'Governance & Policy',
  },
  'building-clean-and-safe-wards-through-citizen-service': {
    slug: 'building-clean-and-safe-wards-through-citizen-service',
    title: 'Building Clean and Safe Wards Through Citizen Service — The Reform Alliance Blog',
    description:
      'Every monthly Community Service Day reminds us that citizenship carries active responsibility across wards and local communities.',
    image: '/src/assets/images/pillar_community_outreach_1796129910123.jpg',
    author: 'Community Service Directorate',
    publishDate: '2026-03-21',
    category: 'Community Impact',
  },
};

const NEWS_CATALOG = {
  'reform-begins-with-us-national-civic-charter': {
    slug: 'reform-begins-with-us-national-civic-charter',
    title: 'Reform Begins With Us: Advancing Disciplined Citizenship Across Nigeria — The Reform Alliance',
    description:
      'The Reform Alliance outlines its non-partisan framework for civic education, ethical leadership formation, and grassroots community service across Nigeria.',
    image: '/src/assets/images/hero_civic_leaders_1796129908798.jpg',
    author: 'Central Secretariat',
    publishDate: 'April 2026',
    category: 'Press Releases',
  },
  'kwara-goldmines-thesis-unlocking-accountable-local-wealth': {
    slug: 'kwara-goldmines-thesis-unlocking-accountable-local-wealth',
    title: 'The Kwara Goldmines Thesis: Unlocking Accountable Local Wealth — The Reform Alliance',
    description:
      'An introduction to our flagship sub-national research initiative examining mineral governance, agricultural corridors, and transparent local development.',
    image: '/src/assets/images/news_kwara_governance_1796129910256.jpg',
    author: 'Policy & Research Directorate',
    publishDate: 'March 2026',
    category: 'Policy Insights',
  },
  'women-and-youth-at-the-centre-of-community-renewal': {
    slug: 'women-and-youth-at-the-centre-of-community-renewal',
    title: 'Women and Youth at the Centre of Community Renewal — The Reform Alliance',
    description:
      'Highlights from our regional empowerment workshops equipping emerging leaders with practical civic, project, and enterprise skills.',
    image: '/src/assets/images/pillar_empowerment_workshop_1796129909479.jpg',
    author: 'Youth & Women Inclusion Directorate',
    publishDate: 'March 2026',
    category: 'Event Reports',
  },
  'why-fact-verification-is-a-patriotic-duty': {
    slug: 'why-fact-verification-is-a-patriotic-duty',
    title: 'Why Fact Verification Is a Patriotic Civic Duty — The Reform Alliance',
    description:
      'In an era of rapid rumour and polarisation, disciplined citizens strengthen national unity by refusing to amplify unverified claims.',
    image: '/src/assets/images/news_civic_engagement_1796129909518.jpg',
    author: 'The Reform Alliance Editorial',
    publishDate: 'February 2026',
    category: 'Opinion Pieces',
  },
};

function stripImageExtension(value) {
  return String(value).replace(/\.(jpe?g|png|webp|gif|avif|svg)$/i, '');
}

function stripAssetTimestamp(value) {
  return String(value).replace(/[_-]\d{10,}$/, '');
}

function extractImageStems(imageUrl) {
  const clean = String(imageUrl || '').trim().split('?')[0].split('#')[0];
  const file = clean.split('/').pop() || '';
  if (!file || file.startsWith('data:')) return [];
  const lower = file.toLowerCase();
  const noExt = stripImageExtension(lower);
  const noTs = stripAssetTimestamp(noExt);
  return [lower, noExt, noTs].filter(Boolean);
}

function slugifyText(value) {
  return stripImageExtension(String(value).trim())
    .toLowerCase()
    .replace(/[_]+/g, '-')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function normalizeSlugInput(rawSlug) {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    decoded = rawSlug;
  }
  return decoded.trim().replace(/^\/+|\/+$/g, '').toLowerCase();
}

function findCatalogEntry(catalog, rawSlug) {
  const cleaned = normalizeSlugInput(rawSlug);
  if (!cleaned) return null;
  const withoutExt = stripImageExtension(cleaned);
  const withoutTs = stripAssetTimestamp(withoutExt);

  if (Object.prototype.hasOwnProperty.call(catalog, cleaned)) {
    return catalog[cleaned];
  }
  if (Object.prototype.hasOwnProperty.call(catalog, withoutExt)) {
    return catalog[withoutExt];
  }
  if (Object.prototype.hasOwnProperty.call(catalog, withoutTs)) {
    return catalog[withoutTs];
  }

  const normalized = slugifyText(withoutExt);
  const normalizedNoTs = slugifyText(withoutTs);

  for (const key of Object.keys(catalog)) {
    const entry = catalog[key];
    const stems = extractImageStems(entry.image);
    if (
      slugifyText(key) === normalized ||
      slugifyText(key) === normalizedNoTs ||
      slugifyText(entry.title) === normalized ||
      slugifyText(entry.title) === normalizedNoTs ||
      stems.some(
        (s) =>
          s === cleaned ||
          s === withoutExt ||
          s === withoutTs ||
          slugifyText(s) === normalized ||
          slugifyText(s) === normalizedNoTs
      )
    ) {
      return entry;
    }
  }
  return null;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resolveSafeImageUrl(rawImg) {
  const fallback = `${CANONICAL_ORIGIN}${DEFAULT_FLYER}`;
  if (!rawImg || typeof rawImg !== 'string') return fallback;
  const trimmed = rawImg.trim();
  if (!trimmed || trimmed.startsWith('data:')) return fallback;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return `${CANONICAL_ORIGIN}${trimmed}`;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

function readIndexHtmlTemplate() {
  const distPath = path.resolve(process.cwd(), 'dist', 'index.html');
  if (fs.existsSync(distPath)) {
    return fs.readFileSync(distPath, 'utf8');
  }
  const rootPath = path.resolve(process.cwd(), 'index.html');
  if (fs.existsSync(rootPath)) {
    return fs.readFileSync(rootPath, 'utf8');
  }
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${DEFAULT_TITLE}</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;
}

function stripExistingSocialTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta[^>]+name=["']description["'][^>]*>/gi, '')
    .replace(/<meta[^>]+property=["']og:[^"']+["'][^>]*>/gi, '')
    .replace(/<meta[^>]+property=["']article:[^"']+["'][^>]*>/gi, '')
    .replace(/<meta[^>]+name=["']twitter:[^"']+["'][^>]*>/gi, '')
    .replace(/<link[^>]+rel=["']canonical["'][^>]*>/gi, '');
}

/**
 * @param {import('node:http').IncomingMessage} req
 * @param {import('node:http').ServerResponse} res
 */
export default function handler(req, res) {
  const parsedUrl = new URL(req.url || '/', CANONICAL_ORIGIN);
  const type = parsedUrl.searchParams.get('type') === 'news' ? 'news' : 'blog';
  const rawSlug = parsedUrl.searchParams.get('slug') || '';

  const catalog = type === 'news' ? NEWS_CATALOG : BLOG_CATALOG;
  const matched = rawSlug ? findCatalogEntry(catalog, rawSlug) : null;

  const queryTitle = (parsedUrl.searchParams.get('t') || '').trim().slice(0, 140);
  const queryDesc = (parsedUrl.searchParams.get('d') || '').trim().slice(0, 220);
  const queryImg = (parsedUrl.searchParams.get('img') || '').trim();

  const resolvedSlug = matched
    ? matched.slug
    : slugifyText(normalizeSlugInput(rawSlug));

  const title = matched
    ? matched.title
    : queryTitle
      ? `${queryTitle} — The Reform Alliance Blog`
      : DEFAULT_TITLE;
  const description = matched
    ? matched.description
    : queryDesc || DEFAULT_DESCRIPTION;
  const imageUrl = resolveSafeImageUrl(matched ? matched.image : queryImg);
  const canonicalPath = resolvedSlug
    ? `/${type === 'news' ? 'news' : 'blog'}/${resolvedSlug}`
    : '/';
  const canonicalUrl = `${CANONICAL_ORIGIN}${canonicalPath}`;

  const headTags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="${matched || queryTitle ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="The Reform Alliance" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:secure_url" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(title)}" />`,
    matched?.publishDate
      ? `<meta property="article:published_time" content="${escapeHtml(matched.publishDate)}" />`
      : '',
    matched?.author
      ? `<meta property="article:author" content="${escapeHtml(matched.author)}" />`
      : '',
    matched?.category
      ? `<meta property="article:section" content="${escapeHtml(matched.category)}" />`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  const template = stripExistingSocialTags(readIndexHtmlTemplate());
  const finalHtml = template.replace('</head>', `    ${headTags}\n  </head>`);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=300, stale-while-revalidate=600'
  );
  res.end(finalHtml);
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FALLBACK_ORIGIN = 'https://reformalliance.ng';
const FALLBACK_TITLE = 'The Reform Alliance — Reform Begins With Us';
const FALLBACK_DESCRIPTION =
  'The Reform Alliance is a Nigerian civic and leadership movement dedicated to empowering communities, promoting accountability, and inspiring positive change.';
const FALLBACK_BANNER = '/assets/aistudio/1796760639046_61dbdee1.jpg';

const FALLBACK_BLOG_POSTS = [
  {
    slug: 'why-civic-discipline-must-precede-national-renewal',
    title: 'Why Civic Discipline Must Precede National Renewal — The Reform Alliance Blog',
    description:
      'Lasting national development does not start inside distant chambers; it begins with how ordinary citizens uphold standards in their neighbourhoods, schools, and local institutions.',
    image:
      'https://reformalliance.ng/images/blog/why-civic-discipline-must-precede-national-renewal.jpg',
    imageAlt: 'Nigerian civic leaders collaborating during a movement strategy briefing',
    author: 'The Reform Alliance Editorial',
    publishDate: '2026-04-12',
    category: 'Civic Leadership',
    legacyImageStems: ['hero_civic_leaders_1796129908798', 'hero_civic_leaders'],
  },
  {
    slug: 'field-notes-kwara-goldmines-and-inclusive-local-growth',
    title: 'Field Notes: Kwara Goldmines & Inclusive Local Growth — The Reform Alliance Blog',
    description:
      'State-level wealth creation requires looking closely at under-mapped economic assets, artisan livelihoods, and transparent environmental stewardship.',
    image:
      'https://reformalliance.ng/images/blog/field-notes-kwara-goldmines-and-inclusive-local-growth.jpg',
    imageAlt: 'Policy researchers reviewing Kwara state development maps and briefs',
    author: 'Research & Policy Desk',
    publishDate: '2026-04-02',
    category: 'Governance & Policy',
    legacyImageStems: ['news_kwara_governance_1796129910256', 'news_kwara_governance'],
  },
  {
    slug: 'building-clean-and-safe-wards-through-citizen-service',
    title: 'Building Clean and Safe Wards Through Citizen Service — The Reform Alliance Blog',
    description:
      'Every monthly Community Service Day reminds us that citizenship carries active responsibility across wards and local communities.',
    image:
      'https://reformalliance.ng/images/blog/building-clean-and-safe-wards-through-citizen-service.jpg',
    imageAlt: 'Volunteers conducting neighbourhood environmental and community outreach',
    author: 'Community Service Directorate',
    publishDate: '2026-03-21',
    category: 'Community Impact',
    legacyImageStems: [
      'pillar_community_outreach_1796129910123',
      'pillar_community_outreach',
    ],
  },
];

const FALLBACK_NEWS_ARTICLES = [
  {
    slug: 'reform-begins-with-us-national-civic-charter',
    title: 'Reform Begins With Us: Advancing Disciplined Citizenship Across Nigeria — The Reform Alliance',
    description:
      'The Reform Alliance outlines its non-partisan framework for civic education, ethical leadership formation, and grassroots community service across Nigeria.',
    image:
      'https://reformalliance.ng/images/blog/why-civic-discipline-must-precede-national-renewal.jpg',
    imageAlt: 'Nigerian civic leaders collaborating during a movement strategy briefing',
    author: 'Central Secretariat',
    publishDate: 'April 2026',
    category: 'Press Releases',
    legacyImageStems: ['hero_civic_leaders_1796129908798', 'hero_civic_leaders'],
  },
  {
    slug: 'kwara-goldmines-thesis-unlocking-accountable-local-wealth',
    title: 'The Kwara Goldmines Thesis: Unlocking Accountable Local Wealth — The Reform Alliance',
    description:
      'An introduction to our flagship sub-national research initiative examining mineral governance, agricultural corridors, and transparent local development.',
    image:
      'https://reformalliance.ng/images/blog/field-notes-kwara-goldmines-and-inclusive-local-growth.jpg',
    imageAlt: 'Policy researchers reviewing Kwara state development maps and briefs',
    author: 'Policy & Research Directorate',
    publishDate: 'March 2026',
    category: 'Policy Insights',
    legacyImageStems: ['news_kwara_governance_1796129910256', 'news_kwara_governance'],
  },
  {
    slug: 'women-and-youth-at-the-centre-of-community-renewal',
    title: 'Women and Youth at the Centre of Community Renewal — The Reform Alliance',
    description:
      'Highlights from our regional empowerment workshops equipping emerging leaders with practical civic, project, and enterprise skills.',
    image:
      'https://reformalliance.ng/images/blog/women-and-youth-at-the-centre-of-community-renewal.jpg',
    imageAlt: 'Diverse Nigerian women and youth engaged in an empowerment workshop',
    author: 'Youth & Women Inclusion Directorate',
    publishDate: 'March 2026',
    category: 'Event Reports',
    legacyImageStems: [
      'pillar_empowerment_workshop_1796129909479',
      'pillar_empowerment_workshop',
    ],
  },
  {
    slug: 'why-fact-verification-is-a-patriotic-duty',
    title: 'Why Fact Verification Is a Patriotic Civic Duty — The Reform Alliance',
    description:
      'In an era of rapid rumour and polarisation, disciplined citizens strengthen national unity by refusing to amplify unverified claims.',
    image:
      'https://reformalliance.ng/images/blog/why-fact-verification-is-a-patriotic-duty.jpg',
    imageAlt: 'Citizens discussing verified civic information outdoors',
    author: 'The Reform Alliance Editorial',
    publishDate: 'February 2026',
    category: 'Opinion Pieces',
    legacyImageStems: ['news_civic_engagement_1796129909518', 'news_civic_engagement'],
  },
];

function readJsonCandidates(fileUrl, cwdSegments) {
  const candidates = [fileURLToPath(fileUrl), path.resolve(process.cwd(), ...cwdSegments)];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
}

function loadSeoCatalog() {
  const parsed = readJsonCandidates(
    new URL('../src/data/seoCatalog.json', import.meta.url),
    ['src', 'data', 'seoCatalog.json']
  );
  if (
    parsed &&
    Array.isArray(parsed.blogPosts) &&
    Array.isArray(parsed.newsArticles)
  ) {
    return {
      canonicalOrigin: parsed.canonicalOrigin || FALLBACK_ORIGIN,
      defaultTitle: parsed.defaultTitle || FALLBACK_TITLE,
      defaultDescription: parsed.defaultDescription || FALLBACK_DESCRIPTION,
      defaultBanner: parsed.defaultBanner || FALLBACK_BANNER,
      blogPosts: parsed.blogPosts,
      newsArticles: parsed.newsArticles,
    };
  }
  return {
    canonicalOrigin: FALLBACK_ORIGIN,
    defaultTitle: FALLBACK_TITLE,
    defaultDescription: FALLBACK_DESCRIPTION,
    defaultBanner: FALLBACK_BANNER,
    blogPosts: FALLBACK_BLOG_POSTS,
    newsArticles: FALLBACK_NEWS_ARTICLES,
  };
}

function buildExcerpt(text, maxLength = 155) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength).trimEnd()}…`;
}

function loadFirebaseConfig() {
  const fileConfig =
    readJsonCandidates(
      new URL('../firebase-applet-config.json', import.meta.url),
      ['firebase-applet-config.json']
    ) || {};
  const projectId =
    process.env.FIREBASE_PROJECT_ID ||
    process.env.VITE_FIREBASE_PROJECT_ID ||
    fileConfig.projectId ||
    '';
  const firestoreDatabaseId =
    process.env.FIREBASE_FIRESTORE_DATABASE_ID ||
    process.env.VITE_FIREBASE_FIRESTORE_DATABASE_ID ||
    fileConfig.firestoreDatabaseId ||
    '';
  const apiKey =
    process.env.FIREBASE_API_KEY ||
    process.env.VITE_FIREBASE_API_KEY ||
    fileConfig.apiKey ||
    '';

  if (!projectId || !firestoreDatabaseId || !apiKey) {
    return null;
  }
  return { projectId, firestoreDatabaseId, apiKey };
}

function firestoreDocToCatalogEntry(doc) {
  const fields = doc?.fields;
  if (!fields) return null;
  if (fields.status?.stringValue && fields.status.stringValue !== 'published') {
    return null;
  }
  const docId = String(doc?.name || '').split('/').pop() || '';
  const slug = String(fields.slug?.stringValue || docId).trim();
  const rawTitle = String(fields.title?.stringValue || '').trim();
  if (!slug || !rawTitle) return null;

  const title = rawTitle.includes('The Reform Alliance')
    ? rawTitle
    : `${rawTitle} — The Reform Alliance Blog`;
  const explicitDescription = String(fields.description?.stringValue || '').trim();
  const description =
    explicitDescription ||
    buildExcerpt(fields.contentBody?.stringValue || '') ||
    FALLBACK_DESCRIPTION;
  const image = String(
    fields.image?.stringValue || fields.featuredImageUrl?.stringValue || ''
  ).trim();

  return {
    slug,
    title,
    description,
    image,
    imageAlt: rawTitle,
    author: String(fields.author?.stringValue || 'The Reform Alliance Editorial'),
    publishDate: String(fields.publishDate?.stringValue || ''),
    category: String(fields.category?.stringValue || ''),
  };
}

async function fetchBlogPostsFromFirestore(rawSlug) {
  const fbConfig = loadFirebaseConfig();
  if (!fbConfig) {
    return { entries: [], reason: 'firestore-config-missing' };
  }

  const baseDocsUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    fbConfig.projectId
  )}/databases/${encodeURIComponent(fbConfig.firestoreDatabaseId)}/documents`;
  const apiKeyParam = `key=${encodeURIComponent(fbConfig.apiKey)}`;

  // 1) Fast O(1) lookup by normalized slug document ID
  const directSlug = slugifyText(normalizeSlugInput(rawSlug));
  let directStatus = 'skipped';
  if (directSlug && /^[a-z0-9-]+$/.test(directSlug)) {
    try {
      const directRes = await fetch(
        `${baseDocsUrl}/blogPosts/${encodeURIComponent(directSlug)}?${apiKeyParam}`,
        { headers: { Accept: 'application/json' } }
      );
      directStatus = String(directRes.status);
      if (directRes.ok) {
        const doc = await directRes.json();
        const entry = firestoreDocToCatalogEntry(doc);
        if (entry) {
          return { entries: [entry], reason: 'firestore-direct' };
        }
      }
    } catch {
      directStatus = 'network-error';
    }
  }

  // 2) Fallback query across all published blogPosts for case/extension/stem matches
  try {
    const queryRes = await fetch(`${baseDocsUrl}:runQuery?${apiKeyParam}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'blogPosts' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'status' },
              op: 'EQUAL',
              value: { stringValue: 'published' },
            },
          },
          limit: 100,
        },
      }),
    });
    if (!queryRes.ok) {
      return {
        entries: [],
        reason: `firestore-query-http-${queryRes.status}-direct-${directStatus}`,
      };
    }
    const rows = await queryRes.json();
    if (!Array.isArray(rows)) {
      return { entries: [], reason: `firestore-empty-direct-${directStatus}` };
    }
    const entries = rows
      .map((row) => firestoreDocToCatalogEntry(row?.document))
      .filter(Boolean);
    return {
      entries,
      reason:
        entries.length > 0
          ? 'firestore-query'
          : `firestore-no-published-docs-direct-${directStatus}`,
    };
  } catch {
    return {
      entries: [],
      reason: `firestore-query-network-error-direct-${directStatus}`,
    };
  }
}

function stripImageExtension(value) {
  return String(value).replace(/\.(jpe?g|png|webp|gif|avif|svg)$/i, '');
}

function stripAssetTimestamp(value) {
  return String(value).replace(/[_-]\d{10,}$/, '');
}

function extractImageStems(imageUrl, legacyStems = []) {
  const clean = String(imageUrl || '').trim().split('?')[0].split('#')[0];
  const file = clean.split('/').pop() || '';
  const stems = [];
  if (file && !file.startsWith('data:')) {
    const lower = file.toLowerCase();
    const noExt = stripImageExtension(lower);
    const noTs = stripAssetTimestamp(noExt);
    stems.push(lower, noExt, noTs);
  }
  if (Array.isArray(legacyStems)) {
    for (const s of legacyStems) {
      if (s) stems.push(String(s).toLowerCase());
    }
  }
  return Array.from(new Set(stems.filter(Boolean)));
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

function findCatalogEntry(entries, rawSlug) {
  const cleaned = normalizeSlugInput(rawSlug);
  if (!cleaned) return null;
  const withoutExt = stripImageExtension(cleaned);
  const withoutTs = stripAssetTimestamp(withoutExt);
  const normalized = slugifyText(withoutExt);
  const normalizedNoTs = slugifyText(withoutTs);

  for (const entry of entries) {
    const entrySlug = String(entry.slug || '').trim().toLowerCase();
    if (entrySlug === cleaned || entrySlug === withoutExt || entrySlug === withoutTs) {
      return entry;
    }
  }

  for (const entry of entries) {
    const stems = extractImageStems(entry.image, entry.legacyImageStems);
    if (
      slugifyText(entry.slug) === normalized ||
      slugifyText(entry.slug) === normalizedNoTs ||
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

function resolveSafeImageUrl(rawImg, canonicalOrigin, defaultBanner) {
  const fallback = `${canonicalOrigin}${defaultBanner}`;
  if (!rawImg || typeof rawImg !== 'string') return fallback;
  const trimmed = rawImg.trim();
  if (!trimmed || trimmed.startsWith('data:')) return fallback;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return `${canonicalOrigin}${trimmed}`;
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

function getImageMimeType(url) {
  if (/\.png(\?|$)/i.test(url)) return 'image/png';
  if (/\.webp(\?|$)/i.test(url)) return 'image/webp';
  return 'image/jpeg';
}

function readIndexHtmlTemplate(defaultTitle) {
  const candidates = [
    fileURLToPath(new URL('../dist/index.html', import.meta.url)),
    path.resolve(process.cwd(), 'dist', 'index.html'),
    fileURLToPath(new URL('../index.html', import.meta.url)),
    path.resolve(process.cwd(), 'index.html'),
  ];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        return fs.readFileSync(filePath, 'utf8');
      }
    } catch {
      // Try next candidate
    }
  }
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(defaultTitle)}</title>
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

function extractRequestParams(req, canonicalOrigin) {
  const query = req?.query && typeof req.query === 'object' ? req.query : {};
  const parsedUrl = new URL(req.url || '/', canonicalOrigin);
  const pickString = (val) => (Array.isArray(val) ? val[0] : val) || '';

  let type =
    pickString(query.type) === 'news' ||
    parsedUrl.searchParams.get('type') === 'news'
      ? 'news'
      : 'blog';

  let rawSlug =
    pickString(query.slug) || parsedUrl.searchParams.get('slug') || '';

  if (!rawSlug) {
    const candidatePaths = [
      parsedUrl.pathname,
      String(req?.headers?.['x-matched-path'] || ''),
      String(req?.headers?.['x-invoke-path'] || ''),
    ];
    for (const p of candidatePaths) {
      if (!p) continue;
      const cleanPath = p.split('?')[0];
      const newsMatch = cleanPath.match(/^\/news\/([^/]+?)\/?$/i);
      const blogMatch = cleanPath.match(/^\/blog\/([^/]+?)\/?$/i);
      if (newsMatch) {
        type = 'news';
        rawSlug = newsMatch[1];
        break;
      }
      if (blogMatch) {
        type = 'blog';
        rawSlug = blogMatch[1];
        break;
      }
    }
  }

  return { type, rawSlug };
}

/**
 * @param {import('node:http').IncomingMessage & { query?: Record<string, string | string[]> }} req
 * @param {import('node:http').ServerResponse} res
 */
export default async function handler(req, res) {
  const catalogData = loadSeoCatalog();
  const canonicalOrigin = catalogData.canonicalOrigin;
  const { type, rawSlug } = extractRequestParams(req, canonicalOrigin);

  let matched = null;
  let matchReason = 'missing-slug';

  if (rawSlug) {
    if (type === 'blog') {
      const firestoreResult = await fetchBlogPostsFromFirestore(rawSlug);
      const firestoreMatch = findCatalogEntry(firestoreResult.entries, rawSlug);
      if (firestoreMatch) {
        matched = firestoreMatch;
        matchReason = firestoreResult.reason;
      } else {
        const catalogMatch = findCatalogEntry(catalogData.blogPosts, rawSlug);
        if (catalogMatch) {
          matched = catalogMatch;
          matchReason = `seo-catalog-fallback:${firestoreResult.reason}`;
        } else {
          matchReason = `not-found:${firestoreResult.reason}`;
        }
      }
    } else {
      matched = findCatalogEntry(catalogData.newsArticles, rawSlug);
      matchReason = matched ? 'news-seo-catalog' : 'news-not-found';
    }
  }

  const resolvedSlug = matched
    ? matched.slug
    : slugifyText(normalizeSlugInput(rawSlug));

  const title = matched ? matched.title : catalogData.defaultTitle;
  const description = matched
    ? matched.description
    : catalogData.defaultDescription;
  const imageUrl = resolveSafeImageUrl(
    matched ? matched.image : '',
    canonicalOrigin,
    catalogData.defaultBanner
  );
  const imageAlt = matched?.imageAlt || title;
  const imageMime = getImageMimeType(imageUrl);
  const canonicalPath = resolvedSlug
    ? `/${type === 'news' ? 'news' : 'blog'}/${resolvedSlug}`
    : '/';
  const canonicalUrl = `${canonicalOrigin}${canonicalPath}`;

  const headTags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="${matched ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="The Reform Alliance" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:secure_url" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:type" content="${imageMime}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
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

  const template = stripExistingSocialTags(
    readIndexHtmlTemplate(catalogData.defaultTitle)
  );
  const finalHtml = /<meta[^>]+name=["']viewport["'][^>]*>/i.test(template)
    ? template.replace(
        /(<meta[^>]+name=["']viewport["'][^>]*>)/i,
        `$1\n    ${headTags}`
      )
    : template.replace('</head>', `    ${headTags}\n  </head>`);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-OG-Matched', matched ? 'true' : 'false');
  res.setHeader('X-OG-Reason', matchReason);
  res.setHeader('X-OG-Slug', resolvedSlug || 'none');
  res.setHeader(
    'Cache-Control',
    'public, max-age=0, s-maxage=60, stale-while-revalidate=300'
  );
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  res.end(finalHtml);
}

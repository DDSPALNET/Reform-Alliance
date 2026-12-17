import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'serve-uploaded-blog-images-dev',
        configureServer(server) {
          server.middlewares.use('/images/uploads', async (req, res, next) => {
            try {
              const mod = await import('./api/blog-image.js');
              await mod.default(req, res);
            } catch {
              next();
            }
          });
        },
      },
      // Copies src/assets into dist/ and pre-renders per-post HTML files
      // with dedicated Open Graph & Twitter Card tags for social crawlers.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distIndexPath = path.resolve(distDir, 'index.html');
          const catalogPath = path.resolve(__dirname, 'src/data/seoCatalog.json');
          if (!fs.existsSync(distIndexPath) || !fs.existsSync(catalogPath)) {
            return;
          }

          interface CatalogEntry {
            slug: string;
            title: string;
            description: string;
            image?: string;
            imageAlt?: string;
            author?: string;
            publishDate?: string;
            category?: string;
          }

          interface SeoCatalog {
            canonicalOrigin: string;
            defaultBanner: string;
            blogPosts: CatalogEntry[];
            newsArticles: CatalogEntry[];
          }

          const catalog = JSON.parse(
            fs.readFileSync(catalogPath, 'utf8'),
          ) as SeoCatalog;
          const baseHtml = fs.readFileSync(distIndexPath, 'utf8');

          const escapeHtml = (value: string): string =>
            String(value)
              .replace(/&/g, '&amp;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#39;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;');

          const stripExistingSocialTags = (html: string): string =>
            html
              .replace(/<title>[\s\S]*?<\/title>/gi, '')
              .replace(/<meta[^>]+name=["']description["'][^>]*>/gi, '')
              .replace(/<meta[^>]+property=["']og:[^"']+["'][^>]*>/gi, '')
              .replace(/<meta[^>]+property=["']article:[^"']+["'][^>]*>/gi, '')
              .replace(/<meta[^>]+name=["']twitter:[^"']+["'][^>]*>/gi, '')
              .replace(/<link[^>]+rel=["']canonical["'][^>]*>/gi, '');

          const resolvePosterPath = (rawImg?: string): string => {
            const trimmed = (rawImg || '').trim();
            if (!trimmed || trimmed.startsWith('data:')) {
              return catalog.defaultBanner;
            }
            return trimmed;
          };

          const getImageMimeType = (url: string): string => {
            if (/\.png(\?|$)/i.test(url)) return 'image/png';
            if (/\.webp(\?|$)/i.test(url)) return 'image/webp';
            return 'image/jpeg';
          };

          const MAX_WHATSAPP_BYTES = 5 * 1024 * 1024;
          const cleanTemplate = stripExistingSocialTags(baseHtml);

          const renderRoute = (
            routePrefix: 'blog' | 'news',
            entry: CatalogEntry,
          ): void => {
            if (!/^[a-z0-9-]+$/i.test(entry.slug)) {
              throw new Error(`Invalid SEO catalog slug: ${entry.slug}`);
            }

            const rawImage = resolvePosterPath(entry.image);
            const relImage = rawImage.startsWith(catalog.canonicalOrigin + '/')
              ? rawImage.slice(catalog.canonicalOrigin.length)
              : rawImage;

            if (relImage.startsWith('/') && !relImage.startsWith('//')) {
              const diskImage = path.resolve(distDir, relImage.slice(1));
              if (!diskImage.startsWith(distDir + path.sep)) {
                throw new Error(`Invalid image path: ${relImage}`);
              }
              if (!fs.existsSync(diskImage)) {
                throw new Error(
                  `Missing poster asset in dist for ${routePrefix}/${entry.slug}: ${relImage}`,
                );
              }
              const stat = fs.statSync(diskImage);
              if (stat.size > MAX_WHATSAPP_BYTES) {
                throw new Error(
                  `Poster exceeds 5MB WhatsApp limit (${stat.size} bytes): ${relImage}`,
                );
              }
            }

            const absoluteImage = relImage.startsWith('/')
              ? `${catalog.canonicalOrigin}${relImage}`
              : rawImage;
            const canonicalUrl = `${catalog.canonicalOrigin}/${routePrefix}/${entry.slug}`;
            const altText = entry.imageAlt || entry.title;
            const imageMime = getImageMimeType(absoluteImage);

            const headTags = [
              `<title>${escapeHtml(entry.title)}</title>`,
              `<meta name="description" content="${escapeHtml(entry.description)}" />`,
              `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
              `<meta property="og:type" content="article" />`,
              `<meta property="og:site_name" content="The Reform Alliance" />`,
              `<meta property="og:title" content="${escapeHtml(entry.title)}" />`,
              `<meta property="og:description" content="${escapeHtml(entry.description)}" />`,
              `<meta property="og:image" content="${escapeHtml(absoluteImage)}" />`,
              `<meta property="og:image:secure_url" content="${escapeHtml(absoluteImage)}" />`,
              `<meta property="og:image:type" content="${imageMime}" />`,
              `<meta property="og:image:width" content="1200" />`,
              `<meta property="og:image:height" content="630" />`,
              `<meta property="og:image:alt" content="${escapeHtml(altText)}" />`,
              `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
              `<meta name="twitter:card" content="summary_large_image" />`,
              `<meta name="twitter:title" content="${escapeHtml(entry.title)}" />`,
              `<meta name="twitter:description" content="${escapeHtml(entry.description)}" />`,
              `<meta name="twitter:image" content="${escapeHtml(absoluteImage)}" />`,
              `<meta name="twitter:image:alt" content="${escapeHtml(altText)}" />`,
              entry.publishDate
                ? `<meta property="article:published_time" content="${escapeHtml(entry.publishDate)}" />`
                : '',
              entry.author
                ? `<meta property="article:author" content="${escapeHtml(entry.author)}" />`
                : '',
              entry.category
                ? `<meta property="article:section" content="${escapeHtml(entry.category)}" />`
                : '',
            ]
              .filter(Boolean)
              .join('\n    ');

            const injectedHtml = /<meta[^>]+name=["']viewport["'][^>]*>/i.test(
              cleanTemplate,
            )
              ? cleanTemplate.replace(
                  /(<meta[^>]+name=["']viewport["'][^>]*>)/i,
                  `$1\n    ${headTags}`,
                )
              : cleanTemplate.replace('</head>', `    ${headTags}\n  </head>`);

            const targetDir = path.resolve(distDir, routePrefix, entry.slug);
            if (!targetDir.startsWith(distDir + path.sep)) {
              throw new Error(`Invalid output directory: ${targetDir}`);
            }
            fs.mkdirSync(targetDir, {recursive: true});
            fs.writeFileSync(
              path.join(targetDir, 'index.html'),
              injectedHtml,
              'utf8',
            );
          };

          for (const post of catalog.blogPosts) {
            renderRoute('blog', post);
          }
          for (const article of catalog.newsArticles) {
            renderRoute('news', article);
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

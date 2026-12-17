import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Share2, Check } from 'lucide-react';
import { SEOHead, MediaImage } from '../components/BrandMark';
import { BlogCard } from '../components/BlogCard';
import {
  estimateReadTime,
  formatPublishDate,
  getBlogExcerpt,
  useBlogPosts,
} from '../services/blogStore';
import { SEED_BLOG_POSTS } from '../data/blogData';

function isShareableFlyerUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const BlogPostDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { posts, loading } = useBlogPosts();
  const [copiedLink, setCopiedLink] = useState(false);

  const post = posts.find((p) => p.slug === slug);

  if (loading && !post) {
    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <div className="h-8 w-40 bg-[#F5F7FA] rounded animate-pulse" />
        <div className="h-12 w-3/4 bg-[#F5F7FA] rounded animate-pulse" />
        <div className="aspect-[16/9] bg-[#F5F7FA] rounded-lg animate-pulse" />
      </section>
    );
  }

  if (!post) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <SEOHead
          title="Blog Post Not Found — The Reform Alliance"
          description="The requested blog post could not be located."
        />
        <h1 className="font-display font-bold text-3xl text-[#111827]">
          Blog Post Not Found
        </h1>
        <p className="text-base text-neutral-600">
          This post may have been moved or removed by the Secretariat.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold bg-[#0E2B48] text-white rounded-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog</span>
        </Link>
      </section>
    );
  }

  const relatedPosts = posts.filter((p) => p.id !== post.id).slice(0, 3);
  const paragraphs = post.contentBody
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const excerpt = getBlogExcerpt(post.contentBody, 155);
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://thereformalliance.org';
  const basePostUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : `https://thereformalliance.org/blog/${post.slug}`;

  const isSeededPost = SEED_BLOG_POSTS.some((s) => s.slug === post.slug);
  let shareUrl = basePostUrl;
  if (!isSeededPost) {
    const shareParams = new URLSearchParams();
    shareParams.set('t', post.title.slice(0, 120));
    shareParams.set('d', excerpt.slice(0, 160));
    if (isShareableFlyerUrl(post.featuredImageUrl)) {
      shareParams.set('img', post.featuredImageUrl.trim());
    }
    shareUrl = `${basePostUrl}?${shareParams.toString()}`;
  }

  const absoluteFlyerUrl = isShareableFlyerUrl(post.featuredImageUrl)
    ? post.featuredImageUrl.trim().startsWith('/')
      ? `${origin}${post.featuredImageUrl.trim()}`
      : post.featuredImageUrl.trim()
    : `${origin}/assets/aistudio/1796760639046_61dbdee1.jpg`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <>
      <SEOHead
        title={`${post.title} — The Reform Alliance Blog`}
        description={excerpt}
        image={post.featuredImageUrl}
        imageAlt={post.title}
        url={basePostUrl}
        type="article"
        publishedTime={post.publishDate}
        author={post.author}
        section={post.category}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: excerpt,
          image: [absoluteFlyerUrl],
          datePublished: post.publishDate,
          dateModified: post.updatedAt || post.publishDate,
          author: {
            '@type': 'Organization',
            name: post.author || 'The Reform Alliance',
          },
          publisher: {
            '@type': 'Organization',
            name: 'The Reform Alliance',
          },
          mainEntityOfPage: basePostUrl,
        }}
      />

      <article className="bg-white py-10 sm:py-16 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E2B48] hover:text-[#1E6B38]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-neutral-500">
              <span className="text-[#1E6B38] font-semibold">
                {post.category}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishDate}>
                {formatPublishDate(post.publishDate)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{estimateReadTime(post.contentBody)}</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] text-[#111827] leading-tight">
              {post.title}
            </h1>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200">
              <div className="text-sm">
                <p className="font-semibold text-[#111827]">{post.author}</p>
                <p className="text-xs text-neutral-500">
                  The Reform Alliance Blog
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-neutral-500 mr-1 inline-flex items-center gap-1">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share:</span>
                </span>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `${post.title} — ${shareUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 rounded hover:border-[#0E2B48]"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    shareUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 rounded hover:border-[#0E2B48]"
                >
                  Facebook
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    post.title
                  )}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 rounded hover:border-[#0E2B48]"
                >
                  X
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    shareUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 rounded hover:border-[#0E2B48]"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 rounded hover:border-[#0E2B48] inline-flex items-center gap-1"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3 h-3 text-[#1E6B38]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <span>Copy Link</span>
                  )}
                </button>
              </div>
            </div>
          </header>

          {post.featuredImageUrl && (
            <figure className="space-y-2.5">
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-neutral-200 bg-[#F5F7FA]">
                <MediaImage
                  src={post.featuredImageUrl}
                  alt={post.title}
                  fallbackTitle={post.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          )}

          {/* Editorial Body Copy */}
          <div className="max-w-[68ch] space-y-5 text-base sm:text-[1.0625rem] text-[#111827]/90 leading-[1.78]">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:text-[#0E2B48] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="bg-[#F5F7FA] py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <h2 className="font-display font-bold text-2xl text-[#111827]">
              More from the Blog
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedPosts.map((related) => (
                <BlogCard key={related.id} post={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

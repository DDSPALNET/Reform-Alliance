import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Share2, Check, Info } from 'lucide-react';
import { SEOHead, MediaImage } from '../components/BrandMark';
import { NEWS_ARTICLES } from '../data/content';
import { NewsCards } from '../components/NewsCards';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [copiedLink, setCopiedLink] = useState(false);

  const article = NEWS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <SEOHead
          title="Article Not Found — The Reform Alliance"
          description="The requested article could not be located."
        />
        <h1 className="font-display font-bold text-3xl text-[#111827]">
          Publication Not Found
        </h1>
        <p className="text-base text-neutral-600">
          The article you are looking for may have moved or has not been published yet.
        </p>
        <Link
          to="/news"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold bg-[#0E2B48] text-white rounded-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to News &amp; Insights</span>
        </Link>
      </section>
    );
  }

  const relatedArticles = NEWS_ARTICLES.filter((a) => a.slug !== article.slug);
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://thereformalliance.org';
  const currentUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : `https://thereformalliance.org/news/${article.slug}`;
  const absoluteFlyerUrl = article.image.startsWith('/')
    ? `${origin}${article.image}`
    : article.image;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <>
      <SEOHead
        title={`${article.title} — The Reform Alliance`}
        description={article.excerpt}
        image={article.image}
        imageAlt={article.imageAlt || article.title}
        url={currentUrl}
        type="article"
        publishedTime={article.publishedDate}
        author={article.author}
        section={article.category}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: article.title,
          description: article.excerpt,
          image: [absoluteFlyerUrl],
          datePublished: article.publishedDate,
          author: {
            '@type': 'Organization',
            name: article.author || 'The Reform Alliance',
          },
          publisher: {
            '@type': 'Organization',
            name: 'The Reform Alliance',
          },
          mainEntityOfPage: currentUrl,
        }}
      />

      <article className="bg-white py-10 sm:py-16 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E2B48] hover:text-[#1E6B38]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to News &amp; Insights</span>
          </Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-neutral-500">
              <span className="text-[#1E6B38] font-semibold">
                {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] text-[#111827] leading-tight">
              {article.title}
            </h1>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200">
              <div className="text-sm">
                <p className="font-semibold text-[#111827]">{article.author}</p>
                <p className="text-xs text-neutral-500">{article.authorRole}</p>
              </div>

              {/* Social Sharing */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-neutral-500 mr-1 inline-flex items-center gap-1">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share:</span>
                </span>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `${article.title} — ${currentUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 rounded hover:border-[#0E2B48]"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    currentUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 rounded hover:border-[#0E2B48]"
                >
                  Facebook
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    article.title
                  )}&url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 rounded hover:border-[#0E2B48]"
                >
                  X
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    currentUrl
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

          <figure className="space-y-2.5">
            <div className="aspect-[16/9] rounded-lg overflow-hidden border border-neutral-200 bg-[#F5F7FA]">
              <MediaImage
                src={article.image}
                alt={article.imageAlt}
                fallbackTitle={article.title}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-xs text-neutral-500 italic">
              {article.imageAlt}
            </figcaption>
          </figure>

          {/* Editorial Body Copy (65-75ch measure) */}
          <div className="max-w-[68ch] space-y-5 text-base sm:text-[1.0625rem] text-[#111827]/90 leading-[1.78]">
            {article.bodyParagraphs.map((paragraph, index) => (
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

          {/* Dedicated Editable Research Section for Kwara Goldmines */}
          {article.researchSection && (
            <section className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-5 max-w-[72ch]">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0E2B48]">
                {article.researchSection.heading}
              </h2>

              <div className="p-4 rounded-md bg-[#FDF8EC] border border-[#B58E31]/60 flex items-start gap-2.5 text-xs sm:text-sm text-[#111827]">
                <Info className="w-4 h-4 text-[#856514] shrink-0 mt-0.5" />
                <p>{article.researchSection.notice}</p>
              </div>

              <p className="text-sm sm:text-base text-[#111827]/85 leading-relaxed">
                {article.researchSection.editableBody}
              </p>

              <div className="space-y-2 pt-2 border-t border-neutral-200">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#111827]">
                  Core Research Questions Under Review
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#111827]/80">
                  {article.researchSection.keyQuestions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <Link
                  to="/pillars#kwara-goldmines"
                  className="text-sm font-semibold text-[#856514] hover:text-[#0E2B48] hover:underline"
                >
                  View Kwara Goldmines Research Page &amp; Document Slots →
                </Link>
              </div>
            </section>
          )}
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-[#F5F7FA] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-display font-bold text-2xl text-[#111827]">
            Related Publications
          </h2>
          <NewsCards articles={relatedArticles} showHeader={false} />
        </div>
      </section>
    </>
  );
};

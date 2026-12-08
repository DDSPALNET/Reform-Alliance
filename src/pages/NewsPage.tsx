import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { SEOHead, MediaImage } from '../components/BrandMark';
import { NewsCards } from '../components/NewsCards';
import { NEWS_ARTICLES, NewsCategory } from '../data/content';

const NEWS_CATEGORIES: Array<'All' | NewsCategory> = [
  'All',
  'Press Releases',
  'Policy Insights',
  'Event Reports',
  'Opinion Pieces',
];

export const NewsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsCategory>(
    'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const featuredArticle = useMemo(
    () => NEWS_ARTICLES.find((a) => a.featured) || NEWS_ARTICLES[0],
    []
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEWS_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <SEOHead
        title="News & Insights — The Reform Alliance"
        description="Official press releases, policy insights, Kwara Goldmines research updates, event reports, and opinion pieces from The Reform Alliance."
      />

      {/* Header */}
      <section className="bg-[#0E2B48] text-white py-14 sm:py-20 border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              Editorial &amp; Research Publications
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              News &amp; Insights
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              Verified statements, civic commentary, policy briefs, and research initiatives from The Reform Alliance.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Lead Story */}
      {featuredArticle && (
        <section className="bg-[#F5F7FA] py-12 sm:py-16 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48] mb-5">
              Featured Publication
            </p>

            <article className="bg-white border border-neutral-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <Link
                to={`/news/${featuredArticle.slug}`}
                className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-neutral-200 overflow-hidden"
              >
                <MediaImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  fallbackTitle={featuredArticle.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </Link>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
                    <span className="text-[#1E6B38] font-semibold">
                      {featuredArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.readTime}</span>
                  </div>

                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-snug">
                    <Link
                      to={`/news/${featuredArticle.slug}`}
                      className="hover:text-[#0E2B48] transition-colors"
                    >
                      {featuredArticle.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-base text-[#111827]/80 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-neutral-600">
                    <span className="font-semibold text-[#111827]">
                      {featuredArticle.author}
                    </span>
                    <span className="block text-neutral-500">
                      {featuredArticle.authorRole}
                    </span>
                  </div>

                  <Link
                    to={`/news/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[#0E2B48] text-white rounded-md hover:bg-[#091D33] transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 text-[#CAA446]" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Filter & Search Bar + Latest Publications */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-neutral-200">
            <div className="flex flex-wrap items-center gap-2">
              {NEWS_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-md border transition-colors whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-[#1E6B38] border-[#1E6B38] text-white'
                      : 'bg-[#F5F7FA] border-neutral-200 text-[#111827] hover:border-[#0E2B48]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <label htmlFor="news-search" className="sr-only">
                Search publications
              </label>
              <input
                id="news-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-[#F5F7FA] border border-neutral-200 rounded-md focus:bg-white focus:border-[#0E2B48] focus:outline-none"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-12 text-center">
              <p className="font-display font-bold text-lg text-[#111827]">
                No publications found in this category yet.
              </p>
              <p className="text-sm text-neutral-600 mt-1.5">
                New press releases, event reports, and policy insights published by the Secretariat will appear here automatically.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold bg-[#0E2B48] text-white rounded-md"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <NewsCards articles={filteredArticles} showHeader={false} />
          )}
        </div>
      </section>
    </>
  );
};

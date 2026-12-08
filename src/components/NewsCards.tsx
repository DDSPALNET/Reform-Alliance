import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ArticleRecord, NEWS_ARTICLES } from '../data/content';
import { MediaImage } from './BrandMark';

interface NewsCardsProps {
  articles?: ArticleRecord[];
  showHeader?: boolean;
}

export const NewsCards: React.FC<NewsCardsProps> = ({
  articles = NEWS_ARTICLES.slice(0, 3),
  showHeader = true,
}) => {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                Editorial &amp; Publications
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#111827] mt-2">
                Latest News &amp; Insights
              </h2>
            </div>

            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E2B48] hover:text-[#1E6B38] whitespace-nowrap shrink-0"
            >
              <span>View All Publications</span>
              <ArrowRight className="w-4 h-4 text-[#B58E31]" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#0E2B48] transition-colors duration-150 group"
            >
              <div>
                <Link
                  to={`/news/${article.slug}`}
                  className="block aspect-[4/3] overflow-hidden bg-[#F5F7FA]"
                >
                  <MediaImage
                    src={article.image}
                    alt={article.imageAlt}
                    fallbackTitle={article.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </Link>

                <div className="p-6">
                  {/* Unboxed clean metadata per Zero-Pill policy */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 font-medium">
                    <span className="text-[#1E6B38] font-semibold">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#111827] mt-2.5 leading-snug group-hover:text-[#0E2B48] transition-colors">
                    <Link to={`/news/${article.slug}`}>{article.title}</Link>
                  </h3>

                  <p className="text-sm text-[#111827]/75 mt-3 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-neutral-100 flex items-center justify-between">
                <Link
                  to={`/news/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#856514] hover:text-[#0E2B48] transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 text-[#B58E31]" />
                </Link>
                <span className="text-xs text-neutral-500">{article.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

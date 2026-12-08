import React, { useMemo, useState } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import { SEOHead } from '../components/BrandMark';
import { BlogCard } from '../components/BlogCard';
import { DEFAULT_BLOG_CATEGORIES, useBlogPosts } from '../services/blogStore';

export const BlogPage: React.FC = () => {
  const { posts, loading, error, reload } = useBlogPosts();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const unique = new Set<string>(DEFAULT_BLOG_CATEGORIES);
    posts.forEach((p) => {
      if (p.category) unique.add(p.category);
    });
    return ['All', ...Array.from(unique)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.contentBody.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  return (
    <>
      <SEOHead
        title="Blog — The Reform Alliance"
        description="Read community reflections, civic leadership essays, and field notes on The Reform Alliance Blog."
      />

      {/* Editorial Header */}
      <section className="bg-[#0E2B48] text-white py-14 sm:py-20 border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              Movement Journal &amp; Perspectives
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              The Reform Alliance Blog
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              Stories of active citizenship, leadership insights, and community impact across Nigeria.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Category Filters + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-neutral-200">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => (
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

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <label htmlFor="blog-search" className="sr-only">
                Search blog posts
              </label>
              <input
                id="blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blog posts..."
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-[#F5F7FA] border border-neutral-200 rounded-md focus:bg-white focus:border-[#0E2B48] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-md bg-[#FDF8EC] border border-[#B58E31]/60 text-sm text-[#111827] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#856514]" />
                <span>{error}</span>
              </div>
              <button
                type="button"
                onClick={() => void reload()}
                className="text-xs font-semibold text-[#0E2B48] underline"
              >
                Retry
              </button>
            </div>
          )}

          {loading && posts.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="bg-[#F5F7FA] border border-neutral-200 rounded-lg h-96 animate-pulse"
                />
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-12 text-center space-y-4">
              <p className="font-display font-bold text-lg text-[#111827]">
                {posts.length === 0
                  ? 'No blog posts published yet.'
                  : 'No blog posts match your current filter.'}
              </p>
              <p className="text-sm text-neutral-600 max-w-md mx-auto">
                {posts.length === 0
                  ? 'New articles published by the Secretariat will appear here.'
                  : 'Try selecting another category or clearing your search query.'}
              </p>
              {posts.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2.5 text-xs font-semibold bg-white border border-neutral-300 text-[#111827] rounded-md hover:border-[#0E2B48]"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

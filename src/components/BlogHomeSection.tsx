import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useBlogPosts } from '../services/blogStore';
import { BlogCard } from './BlogCard';

export const BlogHomeSection: React.FC = () => {
  const { posts, loading } = useBlogPosts();
  const latestPosts = posts.slice(0, 3);

  return (
    <section className="bg-[#F5F7FA] py-16 sm:py-20 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
              Movement Journal
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#111827] mt-2">
              From Our Blog
            </h2>
            <p className="text-base text-[#111827]/75 mt-2.5 leading-relaxed">
              Reflections, field notes, and civic essays from The Reform Alliance across Nigeria.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E2B48] hover:text-[#1E6B38] whitespace-nowrap shrink-0"
          >
            <span>Explore All Blog Posts</span>
            <ArrowRight className="w-4 h-4 text-[#B58E31]" />
          </Link>
        </div>

        {loading && latestPosts.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="bg-white border border-neutral-200 rounded-lg h-96 animate-pulse"
              />
            ))}
          </div>
        ) : latestPosts.length === 0 ? (
          <div className="bg-white border border-neutral-200 rounded-lg p-10 text-center space-y-2">
            <p className="font-display font-bold text-lg text-[#111827]">
              No blog posts published yet.
            </p>
            <p className="text-sm text-neutral-600">
              Articles published by the Secretariat will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {latestPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

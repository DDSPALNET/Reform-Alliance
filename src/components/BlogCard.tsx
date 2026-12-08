import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  estimateReadTime,
  formatPublishDate,
  getBlogExcerpt,
} from '../services/blogStore';
import { BlogPost } from '../types/blog';
import { MediaImage } from './BrandMark';

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <article className="bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#0E2B48] transition-colors duration-150 group">
      <div>
        <Link
          to={`/blog/${post.slug}`}
          className="block aspect-[4/3] overflow-hidden bg-[#F5F7FA]"
        >
          <MediaImage
            src={post.featuredImageUrl}
            alt={post.title}
            fallbackTitle={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
          />
        </Link>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 font-medium">
            <span className="text-[#1E6B38] font-semibold">{post.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishDate}>
              {formatPublishDate(post.publishDate)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{estimateReadTime(post.contentBody)}</span>
          </div>

          <h3 className="font-display font-bold text-lg sm:text-xl text-[#111827] mt-2.5 leading-snug group-hover:text-[#0E2B48] transition-colors">
            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>

          <p className="text-sm text-[#111827]/75 mt-3 leading-relaxed line-clamp-3">
            {getBlogExcerpt(post.contentBody)}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#856514] hover:text-[#0E2B48] transition-colors"
        >
          <span>Read Post</span>
          <ArrowRight className="w-4 h-4 text-[#B58E31]" />
        </Link>
        <span className="text-xs text-neutral-500 truncate max-w-[140px]">
          {post.author}
        </span>
      </div>
    </article>
  );
};

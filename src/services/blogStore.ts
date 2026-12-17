import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_BLOG_CATEGORIES, SEED_BLOG_POSTS } from '../data/blogData';
import { BlogPost, BlogPostInput } from '../types/blog';

export { DEFAULT_BLOG_CATEGORIES };

const BLOG_STORAGE_KEY = 'tra_blog_posts_v1';
const BLOG_CHANGE_EVENT = 'tra-blog-posts-changed';

function stripImageExtension(value: string): string {
  return value.replace(/\.(jpe?g|png|webp|gif|avif|svg)$/i, '');
}

function stripAssetTimestamp(value: string): string {
  return value.replace(/[_-]\d{10,}$/, '');
}

function extractImageFilenameStems(imageUrl: string): string[] {
  const clean = imageUrl.trim().split('?')[0].split('#')[0];
  const lastSegment = clean.split('/').pop() || '';
  if (!lastSegment || lastSegment.startsWith('data:')) return [];
  const lower = lastSegment.toLowerCase();
  const withoutExt = stripImageExtension(lower);
  const withoutTs = stripAssetTimestamp(withoutExt);
  return Array.from(new Set([lower, withoutExt, withoutTs].filter(Boolean)));
}

export function slugifyTitle(title: string): string {
  const cleaned = stripImageExtension(title.trim());
  const base = cleaned
    .toLowerCase()
    .replace(/[_]+/g, '-')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return base || `post-${Date.now()}`;
}

export function normalizeBlogSlug(rawSlug: string): string {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    decoded = rawSlug;
  }
  return decoded
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();
}

export function findBlogPostBySlug(
  posts: BlogPost[],
  rawSlug?: string
): BlogPost | undefined {
  if (!rawSlug) return undefined;
  const cleaned = normalizeBlogSlug(rawSlug);
  if (!cleaned) return undefined;

  const withoutExt = stripImageExtension(cleaned);
  const withoutTs = stripAssetTimestamp(withoutExt);
  const normalizedSlug = slugifyTitle(withoutExt);
  const normalizedNoTs = slugifyTitle(withoutTs);

  return (
    posts.find((p) => p.slug.trim().toLowerCase() === cleaned) ||
    posts.find((p) => p.slug.trim().toLowerCase() === withoutExt) ||
    posts.find((p) => p.slug.trim().toLowerCase() === withoutTs) ||
    posts.find((p) => p.id.trim().toLowerCase() === cleaned) ||
    posts.find((p) => slugifyTitle(p.slug) === normalizedSlug) ||
    posts.find((p) => slugifyTitle(p.slug) === normalizedNoTs) ||
    posts.find((p) => slugifyTitle(p.title) === normalizedSlug) ||
    posts.find((p) => slugifyTitle(p.title) === normalizedNoTs) ||
    posts.find((p) => {
      const stems = extractImageFilenameStems(p.featuredImageUrl);
      return stems.some(
        (stem) =>
          stem === cleaned ||
          stem === withoutExt ||
          stem === withoutTs ||
          slugifyTitle(stem) === normalizedSlug ||
          slugifyTitle(stem) === normalizedNoTs
      );
    })
  );
}

function ensureUniqueSlugs(posts: BlogPost[]): BlogPost[] {
  const used = new Set<string>();
  return posts.map((post) => {
    const rawCandidate = post.slug && !/\.(jpe?g|png|webp|gif|avif|svg)$/i.test(post.slug)
      ? post.slug
      : post.title || post.id;
    const base = slugifyTitle(rawCandidate);
    let candidate = base;
    let counter = 2;
    while (used.has(candidate)) {
      candidate = `${base}-${counter}`;
      counter += 1;
    }
    used.add(candidate);
    return candidate === post.slug ? post : { ...post, slug: candidate };
  });
}

function sortPosts(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const dateDiff = b.publishDate.localeCompare(a.publishDate);
    if (dateDiff !== 0) return dateDiff;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

function upgradeSeededPostImages(posts: BlogPost[]): BlogPost[] {
  const seedById = new Map(SEED_BLOG_POSTS.map((p) => [p.id, p]));
  return posts.map((post) => {
    const seed = seedById.get(post.id);
    if (
      seed &&
      post.featuredImageUrl.startsWith('/src/assets/') &&
      post.updatedAt === seed.updatedAt
    ) {
      return { ...post, featuredImageUrl: seed.featuredImageUrl };
    }
    return post;
  });
}

function readStoredPosts(): BlogPost[] {
  if (typeof window === 'undefined') {
    return sortPosts(ensureUniqueSlugs(SEED_BLOG_POSTS));
  }
  try {
    const raw = window.localStorage.getItem(BLOG_STORAGE_KEY);
    if (!raw) {
      const seeded = sortPosts(ensureUniqueSlugs(SEED_BLOG_POSTS));
      window.localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return sortPosts(ensureUniqueSlugs(SEED_BLOG_POSTS));
    }
    return sortPosts(
      ensureUniqueSlugs(upgradeSeededPostImages(parsed as BlogPost[]))
    );
  } catch {
    return sortPosts(ensureUniqueSlugs(SEED_BLOG_POSTS));
  }
}

function writeStoredPosts(posts: BlogPost[]): BlogPost[] {
  const sorted = sortPosts(ensureUniqueSlugs(posts));
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(sorted));
    } catch {
      throw new Error(
        'Browser storage limit reached. Please upload a smaller image or remove an older post.'
      );
    }
    window.dispatchEvent(new CustomEvent(BLOG_CHANGE_EVENT));
  }
  return sorted;
}

export function getBlogPosts(): BlogPost[] {
  return readStoredPosts();
}

export function createBlogPost(input: BlogPostInput): BlogPost {
  const existing = readStoredPosts();
  const baseSlug = slugifyTitle(input.title);
  let slug = baseSlug;
  let counter = 2;
  while (existing.some((p) => p.slug === slug)) {
    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const now = new Date().toISOString();
  const created: BlogPost = {
    id: `blog-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    slug,
    title: input.title.trim(),
    publishDate: input.publishDate,
    category: input.category.trim(),
    featuredImageUrl: input.featuredImageUrl.trim(),
    contentBody: input.contentBody.trim(),
    author: (input.author || 'The Reform Alliance Editorial').trim(),
    updatedAt: now,
  };

  writeStoredPosts([created, ...existing]);
  return created;
}

export function updateBlogPost(id: string, input: BlogPostInput): BlogPost {
  const existing = readStoredPosts();
  const target = existing.find((p) => p.id === id);
  if (!target) {
    throw new Error('Blog post not found.');
  }

  const baseSlug = slugifyTitle(input.title);
  let slug = baseSlug;
  let counter = 2;
  while (existing.some((p) => p.id !== id && p.slug === slug)) {
    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const updated: BlogPost = {
    ...target,
    slug,
    title: input.title.trim(),
    publishDate: input.publishDate,
    category: input.category.trim(),
    featuredImageUrl: input.featuredImageUrl.trim(),
    contentBody: input.contentBody.trim(),
    author: (input.author || target.author || 'The Reform Alliance Editorial').trim(),
    updatedAt: new Date().toISOString(),
  };

  writeStoredPosts(existing.map((p) => (p.id === id ? updated : p)));
  return updated;
}

export function deleteBlogPost(id: string): void {
  const existing = readStoredPosts();
  writeStoredPosts(existing.filter((p) => p.id !== id));
}

export function resetBlogPostsToSeed(): BlogPost[] {
  return writeStoredPosts(SEED_BLOG_POSTS);
}

export function formatPublishDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    const [year, month, day] = parts;
    const d = new Date(Date.UTC(year, month - 1, day));
    return d.toLocaleDateString('en-NG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    });
  }
  return dateStr;
}

export function getBlogExcerpt(contentBody: string, maxLength = 155): string {
  const clean = contentBody.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength).trimEnd()}…`;
}

export function estimateReadTime(contentBody: string): string {
  const words = contentBody.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export function useBlogPosts(): {
  posts: BlogPost[];
  loading: boolean;
  error: string | null;
  reload: () => void;
} {
  const [posts, setPosts] = useState<BlogPost[]>(() => readStoredPosts());

  const reload = useCallback(() => {
    setPosts(readStoredPosts());
  }, []);

  useEffect(() => {
    const sync = () => setPosts(readStoredPosts());
    window.addEventListener(BLOG_CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(BLOG_CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return { posts, loading: false, error: null, reload };
}

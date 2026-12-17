import { useCallback, useEffect, useState } from 'react';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { DEFAULT_BLOG_CATEGORIES, SEED_BLOG_POSTS } from '../data/blogData';
import { SITE_CONFIG } from '../config/siteConfig';
import { OperationType, auth, db, handleFirestoreError } from '../firebase';
import { BlogPost, BlogPostInput } from '../types/blog';

export { DEFAULT_BLOG_CATEGORIES };

const LEGACY_BLOG_STORAGE_KEY = 'tra_blog_posts_v1';
const BLOG_CHANGE_EVENT = 'tra-blog-posts-changed';
const MAX_UPLOAD_BASE64_LENGTH = 650_000;
const MAX_UPLOAD_BYTES = 500_000;

let cachedPosts: BlogPost[] = [...SEED_BLOG_POSTS];
let hasLoadedFromFirestore = false;
let inFlightFetch: Promise<BlogPost[]> | null = null;
let hasCheckedSeedInit = false;

function clearLegacyLocalBlogStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LEGACY_BLOG_STORAGE_KEY);
  } catch {
    // Ignore storage cleanup errors
  }
}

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
    .replace(/^-|-$/g, '')
    .slice(0, 120)
    .replace(/-+$/g, '');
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

function sortPosts(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const dateDiff = b.publishDate.localeCompare(a.publishDate);
    if (dateDiff !== 0) return dateDiff;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

function formatFirestoreTimestamp(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

function docToBlogPost(docId: string, data: Record<string, unknown>): BlogPost {
  return {
    id: String(data.id || docId),
    slug: String(data.slug || docId),
    title: String(data.title || ''),
    publishDate: String(data.publishDate || ''),
    category: String(data.category || ''),
    featuredImageUrl: String(data.featuredImageUrl || data.image || ''),
    imageAssetId:
      typeof data.imageAssetId === 'string' && data.imageAssetId
        ? data.imageAssetId
        : undefined,
    contentBody: String(data.contentBody || ''),
    author: String(data.author || 'The Reform Alliance Editorial'),
    updatedAt: formatFirestoreTimestamp(data.updatedAt),
  };
}

function notifyBlogListeners(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(BLOG_CHANGE_EVENT));
  }
}

export async function fetchBlogPostsFromFirestore(
  force = false
): Promise<BlogPost[]> {
  clearLegacyLocalBlogStorage();
  if (!force && inFlightFetch) {
    return inFlightFetch;
  }

  inFlightFetch = (async () => {
    const collectionPath = 'blogPosts';
    try {
      const q = query(
        collection(db, collectionPath),
        where('status', '==', 'published'),
        limit(50)
      );
      const snapshot = await getDocs(q);
      const remotePosts = snapshot.docs.map((d) =>
        docToBlogPost(d.id, d.data() as Record<string, unknown>)
      );

      if (remotePosts.length === 0) {
        cachedPosts = sortPosts([...SEED_BLOG_POSTS]);
      } else {
        cachedPosts = sortPosts(remotePosts);
      }

      hasLoadedFromFirestore = true;
      notifyBlogListeners();
      return cachedPosts;
    } catch (error) {
      hasLoadedFromFirestore = true;
      cachedPosts = sortPosts(cachedPosts.length ? cachedPosts : SEED_BLOG_POSTS);
      notifyBlogListeners();
      handleFirestoreError(error, OperationType.LIST, collectionPath);
    } finally {
      inFlightFetch = null;
    }
  })();

  return inFlightFetch;
}

export async function ensureSeedPostsSyncedOnAdmin(): Promise<void> {
  if (hasCheckedSeedInit) return;
  const uid = auth.currentUser?.uid;
  if (!uid) return;
  hasCheckedSeedInit = true;

  const metaRef = doc(db, 'blogMeta', 'seedInit');
  try {
    const metaSnap = await getDoc(metaRef);
    if (metaSnap.exists()) return;

    const batch = writeBatch(db);
    for (const seed of SEED_BLOG_POSTS) {
      const postRef = doc(db, 'blogPosts', seed.slug);
      const seedImage = seed.featuredImageUrl.slice(0, 500);
      batch.set(
        postRef,
        {
          id: seed.slug,
          slug: seed.slug,
          title: seed.title.slice(0, 200),
          publishDate: seed.publishDate,
          category: seed.category.slice(0, 80),
          featuredImageUrl: seedImage,
          image: seedImage,
          description: getBlogExcerpt(seed.contentBody, 200),
          imageAssetId: '',
          contentBody: seed.contentBody.slice(0, 50000),
          author: seed.author.slice(0, 120),
          authorUid: uid,
          status: 'published',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
    batch.set(metaRef, {
      seeded: true,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    await fetchBlogPostsFromFirestore(true);
  } catch (error) {
    hasCheckedSeedInit = false;
    handleFirestoreError(error, OperationType.WRITE, 'blogMeta/seedInit');
  }
}

async function uploadBlogPosterJpeg(
  dataUrl: string,
  slugHint: string
): Promise<{ imageAssetId: string; featuredImageUrl: string }> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in with an Admin account before uploading images.');
  }

  const trimmed = dataUrl.trim();
  const commaIdx = trimmed.indexOf(',');
  const base64 = commaIdx >= 0 ? trimmed.slice(commaIdx + 1) : trimmed;

  if (!/^[A-Za-z0-9+/=]+$/.test(base64) || base64.length < 16) {
    throw new Error('Invalid JPEG image encoding. Please re-select the image file.');
  }
  if (base64.length > MAX_UPLOAD_BASE64_LENGTH) {
    throw new Error(
      'Compressed image is still too large for storage. Please choose a smaller image.'
    );
  }

  const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
  const byteLength = Math.max(16, Math.floor((base64.length * 3) / 4) - padding);
  if (byteLength > MAX_UPLOAD_BYTES) {
    throw new Error(
      'Image exceeds the 500 KB upload limit. Please select a smaller JPEG.'
    );
  }

  const safeSlugPrefix = slugHint
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
  const uniqueSuffix = `${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
  const imageAssetId = `${safeSlugPrefix || 'poster'}-${uniqueSuffix}`.slice(
    0,
    120
  );

  const imagePath = `blogPostImages/${imageAssetId}`;
  try {
    await setDoc(doc(db, 'blogPostImages', imageAssetId), {
      id: imageAssetId,
      contentType: 'image/jpeg',
      base64,
      byteLength,
      authorUid: uid,
      status: 'published',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, imagePath);
  }

  return {
    imageAssetId,
    featuredImageUrl: `${SITE_CONFIG.domain}/images/uploads/${imageAssetId}.jpg`,
  };
}

async function resolveImageForPersistence(
  rawUrl: string,
  existingAssetId: string | undefined,
  slugHint: string
): Promise<{ featuredImageUrl: string; imageAssetId: string }> {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { featuredImageUrl: '', imageAssetId: '' };
  }
  if (trimmed.startsWith('data:image/')) {
    return uploadBlogPosterJpeg(trimmed, slugHint);
  }
  return {
    featuredImageUrl: trimmed.slice(0, 500),
    imageAssetId:
      trimmed.includes('/images/uploads/') && existingAssetId
        ? existingAssetId
        : '',
  };
}

export async function createBlogPost(input: BlogPostInput): Promise<BlogPost> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in to the Admin Panel to publish blog posts.');
  }

  await ensureSeedPostsSyncedOnAdmin().catch(() => undefined);
  const existing = cachedPosts;

  const baseSlug = slugifyTitle(input.title);
  let slug = baseSlug;
  let counter = 2;
  while (existing.some((p) => p.slug === slug)) {
    const suffix = `-${counter}`;
    slug = `${baseSlug.slice(0, 128 - suffix.length)}${suffix}`;
    counter += 1;
  }

  const { featuredImageUrl, imageAssetId } = await resolveImageForPersistence(
    input.featuredImageUrl,
    input.imageAssetId,
    slug
  );

  const trimmedBody = input.contentBody.trim().slice(0, 50000);
  const postPath = `blogPosts/${slug}`;
  try {
    await setDoc(doc(db, 'blogPosts', slug), {
      id: slug,
      slug,
      title: input.title.trim().slice(0, 200),
      publishDate: input.publishDate,
      category: input.category.trim().slice(0, 80),
      featuredImageUrl,
      image: featuredImageUrl,
      description: getBlogExcerpt(trimmedBody, 200),
      imageAssetId,
      contentBody: trimmedBody,
      author: (input.author || 'The Reform Alliance Editorial')
        .trim()
        .slice(0, 120),
      authorUid: uid,
      status: 'published',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, postPath);
  }

  const created: BlogPost = {
    id: slug,
    slug,
    title: input.title.trim().slice(0, 200),
    publishDate: input.publishDate,
    category: input.category.trim().slice(0, 80),
    featuredImageUrl,
    imageAssetId: imageAssetId || undefined,
    contentBody: input.contentBody.trim().slice(0, 50000),
    author: (input.author || 'The Reform Alliance Editorial')
      .trim()
      .slice(0, 120),
    updatedAt: new Date().toISOString(),
  };

  cachedPosts = sortPosts([
    created,
    ...cachedPosts.filter((p) => p.slug !== slug),
  ]);
  notifyBlogListeners();
  return created;
}

export async function updateBlogPost(
  id: string,
  input: BlogPostInput
): Promise<BlogPost> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in to the Admin Panel to save changes.');
  }

  await ensureSeedPostsSyncedOnAdmin().catch(() => undefined);
  const target = cachedPosts.find((p) => p.id === id || p.slug === id);
  if (!target) {
    throw new Error('Blog post not found.');
  }

  const baseSlug = slugifyTitle(input.title);
  let nextSlug = baseSlug;
  let counter = 2;
  while (
    cachedPosts.some(
      (p) => p.id !== target.id && p.slug !== target.slug && p.slug === nextSlug
    )
  ) {
    const suffix = `-${counter}`;
    nextSlug = `${baseSlug.slice(0, 128 - suffix.length)}${suffix}`;
    counter += 1;
  }

  const { featuredImageUrl, imageAssetId } = await resolveImageForPersistence(
    input.featuredImageUrl,
    target.imageAssetId,
    nextSlug
  );

  const trimmedTitle = input.title.trim().slice(0, 200);
  const trimmedCategory = input.category.trim().slice(0, 80);
  const trimmedBody = input.contentBody.trim().slice(0, 50000);
  const trimmedAuthor = (
    input.author ||
    target.author ||
    'The Reform Alliance Editorial'
  )
    .trim()
    .slice(0, 120);

  const trimmedDescription = getBlogExcerpt(trimmedBody, 200);

  if (nextSlug === target.slug) {
    const postPath = `blogPosts/${target.slug}`;
    try {
      await updateDoc(doc(db, 'blogPosts', target.slug), {
        title: trimmedTitle,
        publishDate: input.publishDate,
        category: trimmedCategory,
        featuredImageUrl,
        image: featuredImageUrl,
        description: trimmedDescription,
        imageAssetId,
        contentBody: trimmedBody,
        author: trimmedAuthor,
        status: 'published',
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, postPath);
    }
  } else {
    const batch = writeBatch(db);
    batch.set(doc(db, 'blogPosts', nextSlug), {
      id: nextSlug,
      slug: nextSlug,
      title: trimmedTitle,
      publishDate: input.publishDate,
      category: trimmedCategory,
      featuredImageUrl,
      image: featuredImageUrl,
      description: trimmedDescription,
      imageAssetId,
      contentBody: trimmedBody,
      author: trimmedAuthor,
      authorUid: uid,
      status: 'published',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.delete(doc(db, 'blogPosts', target.slug));
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `blogPosts/${nextSlug}`);
    }
  }

  if (
    target.imageAssetId &&
    target.imageAssetId !== imageAssetId &&
    featuredImageUrl !== target.featuredImageUrl
  ) {
    void deleteDoc(doc(db, 'blogPostImages', target.imageAssetId)).catch(
      () => undefined
    );
  }

  const updated: BlogPost = {
    id: nextSlug,
    slug: nextSlug,
    title: trimmedTitle,
    publishDate: input.publishDate,
    category: trimmedCategory,
    featuredImageUrl,
    imageAssetId: imageAssetId || undefined,
    contentBody: trimmedBody,
    author: trimmedAuthor,
    updatedAt: new Date().toISOString(),
  };

  cachedPosts = sortPosts([
    updated,
    ...cachedPosts.filter((p) => p.id !== target.id && p.slug !== target.slug),
  ]);
  notifyBlogListeners();
  return updated;
}

export async function deleteBlogPost(id: string): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in to the Admin Panel to delete posts.');
  }

  const target = cachedPosts.find((p) => p.id === id || p.slug === id);
  const docId = target ? target.slug : id;
  const postPath = `blogPosts/${docId}`;

  try {
    await deleteDoc(doc(db, 'blogPosts', docId));
    if (target?.imageAssetId) {
      await deleteDoc(doc(db, 'blogPostImages', target.imageAssetId)).catch(
        () => undefined
      );
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, postPath);
  }

  cachedPosts = cachedPosts.filter((p) => p.id !== id && p.slug !== docId);
  notifyBlogListeners();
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
  reload: () => Promise<void>;
} {
  const [posts, setPosts] = useState<BlogPost[]>(() => cachedPosts);
  const [loading, setLoading] = useState<boolean>(!hasLoadedFromFirestore);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const fresh = await fetchBlogPostsFromFirestore(true);
      setPosts(fresh);
    } catch (err) {
      setPosts(cachedPosts);
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load latest blog posts from the server.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const sync = () => setPosts([...cachedPosts]);
    window.addEventListener(BLOG_CHANGE_EVENT, sync);

    if (!hasLoadedFromFirestore) {
      setLoading(true);
      fetchBlogPostsFromFirestore()
        .then((loaded) => {
          setPosts(loaded);
          setError(null);
        })
        .catch(() => {
          setPosts(cachedPosts);
        })
        .finally(() => {
          setLoading(false);
        });
    }

    return () => {
      window.removeEventListener(BLOG_CHANGE_EVENT, sync);
    };
  }, []);

  return { posts, loading, error, reload };
}

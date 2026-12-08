import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  LogOut,
  Search,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { SEOHead, MediaImage } from '../components/BrandMark';
import { BlogEditorModal } from '../components/BlogEditorModal';
import { useAdminAuth } from '../context/AdminAuthContext';
import {
  DEFAULT_BLOG_CATEGORIES,
  deleteBlogPost,
  formatPublishDate,
  useBlogPosts,
} from '../services/blogStore';
import { BlogPost } from '../types/blog';

export const AdminPage: React.FC = () => {
  const {
    loading: authLoading,
    needsSetup,
    authenticated,
    setupAdmin,
    login,
    logout,
  } = useAdminAuth();

  const { posts, loading: postsLoading, reload } = useBlogPosts();

  // Auth form states
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [bannerMessage, setBannerMessage] = useState<{
    type: 'success' | 'error';
    text: string;
    slug?: string;
  } | null>(null);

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
        post.author.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const distinctCategoriesCount = useMemo(() => {
    return new Set(posts.map((p) => p.category).filter(Boolean)).size;
  }, [posts]);

  const latestDateDisplay = useMemo(() => {
    if (posts.length === 0) return '—';
    return formatPublishDate(posts[0].publishDate);
  }, [posts]);

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (password.length < 8) {
      setAuthError('Please choose a password of at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthSubmitting(true);
    const result = await setupAdmin(password);
    setAuthSubmitting(false);
    if (!result.ok) {
      setAuthError(result.error || 'Setup failed.');
      return;
    }
    setPassword('');
    setConfirmPassword('');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!password) {
      setAuthError('Please enter the admin password.');
      return;
    }
    setAuthSubmitting(true);
    const result = await login(password);
    setAuthSubmitting(false);
    if (!result.ok) {
      setAuthError(result.error || 'Sign in failed.');
      return;
    }
    setPassword('');
  };

  const handleOpenCreate = () => {
    setEditingPost(null);
    setEditorOpen(true);
  };

  const handleOpenEdit = (post: BlogPost) => {
    setEditingPost(post);
    setEditorOpen(true);
  };

  const handleDeleteConfirmed = (post: BlogPost) => {
    if (!authenticated) return;
    setDeletingId(post.id);
    try {
      deleteBlogPost(post.id);
      setConfirmDeleteId(null);
      setBannerMessage({
        type: 'success',
        text: `Deleted “${post.title}”.`,
      });
    } catch (err) {
      setBannerMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to delete post.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaved = (saved: BlogPost, mode: 'create' | 'edit') => {
    setBannerMessage({
      type: 'success',
      text:
        mode === 'create'
          ? `Published “${saved.title}”.`
          : `Updated “${saved.title}”.`,
      slug: saved.slug,
    });
  };

  // Loading state
  if (authLoading) {
    return (
      <section className="bg-[#F5F7FA] py-24">
        <SEOHead
          title="Admin Panel — The Reform Alliance"
          description="Secretariat Blog Administration Panel."
        />
        <div className="max-w-md mx-auto px-4 text-center space-y-3">
          <Loader2 className="w-7 h-7 animate-spin text-[#0E2B48] mx-auto" />
          <p className="text-sm text-neutral-600">
            Checking admin authentication status...
          </p>
        </div>
      </section>
    );
  }

  // Unauthenticated: First-Run Setup OR Sign In
  if (!authenticated) {
    return (
      <>
        <SEOHead
          title={
            needsSetup
              ? 'Admin Setup — The Reform Alliance'
              : 'Admin Login — The Reform Alliance'
          }
          description="Authorised Secretariat login to manage The Reform Alliance blog."
        />

        <section className="bg-[#F5F7FA] py-16 sm:py-24 border-b border-neutral-200">
          <div className="max-w-md mx-auto px-4 sm:px-6">
            <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden shadow-xs">
              <div className="bg-[#0E2B48] text-white px-6 py-6 space-y-2">
                <div className="w-10 h-10 rounded-md bg-white/15 flex items-center justify-center text-[#CAA446]">
                  <Lock className="w-5 h-5" />
                </div>
                <h1 className="font-display font-bold text-2xl text-white">
                  {needsSetup ? 'Set Up Admin Password' : 'Secretariat Admin Login'}
                </h1>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {needsSetup
                    ? 'Claim administrator access for The Reform Alliance blog by choosing a strong password.'
                    : 'Sign in with your administrator password to add, edit, or delete blog posts.'}
                </p>
              </div>

              <form
                onSubmit={needsSetup ? handleSetupSubmit : handleLoginSubmit}
                noValidate
                className="p-6 sm:p-7 space-y-5"
              >
                {authError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-md bg-[#FDF8EC] border border-[#B58E31]/60 text-xs sm:text-sm text-[#111827] flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 text-[#856514] shrink-0 mt-0.5" />
                    <span>{authError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-sm font-semibold text-[#111827] mb-1.5"
                  >
                    {needsSetup ? 'Choose Admin Password *' : 'Admin Password *'}
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoFocus
                      autoComplete={
                        needsSetup ? 'new-password' : 'current-password'
                      }
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        needsSetup
                          ? 'Minimum 8 characters'
                          : 'Enter administrator password'
                      }
                      className="w-full min-h-[44px] pl-3.5 pr-11 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                      className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center text-neutral-500 hover:text-[#111827]"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {needsSetup && (
                  <div>
                    <label
                      htmlFor="admin-confirm-password"
                      className="block text-sm font-semibold text-[#111827] mb-1.5"
                    >
                      Confirm Admin Password *
                    </label>
                    <input
                      id="admin-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full min-h-[48px] px-6 py-3 text-sm font-bold bg-[#0E2B48] text-white rounded-md hover:bg-[#091D33] disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
                >
                  {authSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {needsSetup ? 'Save Password & Enter Panel' : 'Sign In'}
                  </span>
                </button>

                {needsSetup && (
                  <div className="p-3.5 rounded-md bg-[#F5F7FA] border border-neutral-200 flex items-start gap-2.5 text-xs text-neutral-600 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-[#1E6B38] shrink-0 mt-0.5" />
                    <span>
                      This one-time setup locks automatically once claimed. Subsequent password changes are restricted to developer access only.
                    </span>
                  </div>
                )}

                <div className="pt-2 border-t border-neutral-100 text-center">
                  <Link
                    to="/blog"
                    className="text-xs font-semibold text-[#0E2B48] hover:underline"
                  >
                    ← Return to Public Blog
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </section>
      </>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <>
      <SEOHead
        title="Blog Admin Panel — The Reform Alliance"
        description="Manage, add, edit, and delete blog posts for The Reform Alliance."
      />

      {/* Admin Top Header */}
      <section className="bg-[#0E2B48] text-white py-10 sm:py-12 border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              Secretariat Content Administration
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Blog Admin Panel
            </h1>
            <p className="text-sm text-white/85">
              Create, update, and manage published articles on The Reform Alliance Blog.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleOpenCreate}
              className="min-h-[44px] px-5 py-2.5 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Add Blog Post</span>
            </button>

            <Link
              to="/blog"
              className="min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white border border-white/30 rounded-md hover:bg-white/10 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>View Public Blog</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={logout}
              className="min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white border border-white/30 rounded-md hover:bg-white/10 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-10 sm:py-12 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Status Banner */}
          {bannerMessage && (
            <div
              role="status"
              aria-live="polite"
              className={`p-4 rounded-md border text-sm flex flex-wrap items-center justify-between gap-3 ${
                bannerMessage.type === 'success'
                  ? 'bg-[#ECF4EF] border-[#1E6B38]/30 text-[#1E6B38]'
                  : 'bg-[#FDF8EC] border-[#B58E31]/60 text-[#111827]'
              }`}
            >
              <div className="flex items-center gap-2 font-medium">
                {bannerMessage.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-[#856514] shrink-0" />
                )}
                <span>{bannerMessage.text}</span>
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold">
                {bannerMessage.slug && (
                  <Link
                    to={`/blog/${bannerMessage.slug}`}
                    className="underline"
                  >
                    View Live Post →
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setBannerMessage(null)}
                  className="text-neutral-600 hover:text-[#111827]"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* Summary KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white border border-neutral-200 rounded-lg p-5">
              <p className="text-xs font-medium text-neutral-500">
                Total Blog Posts
              </p>
              <p className="font-display font-extrabold text-3xl text-[#0E2B48] tabular-nums mt-1">
                {posts.length}
              </p>
            </div>
            <div className="bg-white border border-neutral-200 rounded-lg p-5">
              <p className="text-xs font-medium text-neutral-500">
                Active Categories
              </p>
              <p className="font-display font-extrabold text-3xl text-[#111827] tabular-nums mt-1">
                {distinctCategoriesCount}
              </p>
            </div>
            <div className="bg-white border border-neutral-200 rounded-lg p-5">
              <p className="text-xs font-medium text-neutral-500">
                Latest Publish Date
              </p>
              <p className="font-display font-bold text-xl text-[#111827] tabular-nums mt-2">
                {latestDateDisplay}
              </p>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="bg-white border border-neutral-200 rounded-lg p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#1E6B38] border-[#1E6B38] text-white'
                      : 'bg-[#F5F7FA] border-neutral-200 text-[#111827] hover:border-[#0E2B48]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts in admin..."
                aria-label="Search posts in admin"
                className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm bg-[#F5F7FA] border border-neutral-200 rounded-md focus:bg-white focus:border-[#0E2B48] focus:outline-none"
              />
            </div>
          </div>

          {/* Posts Management List */}
          {postsLoading && posts.length === 0 ? (
            <div className="bg-white border border-neutral-200 rounded-lg p-12 text-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#0E2B48] mx-auto" />
              <p className="text-sm text-neutral-600 mt-2">Loading posts...</p>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="bg-white border border-neutral-200 rounded-lg p-12 text-center space-y-4">
              <p className="font-display font-bold text-lg text-[#111827]">
                {posts.length === 0
                  ? 'No blog posts yet.'
                  : 'No posts match your filter.'}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleOpenCreate}
                  className="px-5 py-2.5 text-xs font-bold bg-[#B58E31] text-[#111827] hover:bg-[#CAA446] rounded-md inline-flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Blog Post</span>
                </button>
                <button
                  type="button"
                  onClick={() => void reload()}
                  className="px-4 py-2.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-300 text-[#111827] rounded-md"
                >
                  Refresh List
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden divide-y divide-neutral-200">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F5F7FA]/60 transition-colors"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="w-20 h-16 rounded overflow-hidden border border-neutral-200 bg-[#F5F7FA] shrink-0">
                      <MediaImage
                        src={post.featuredImageUrl}
                        alt={post.title}
                        fallbackTitle="Post"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                        <span className="font-semibold text-[#1E6B38]">
                          {post.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <time
                          dateTime={post.publishDate}
                          className="tabular-nums"
                        >
                          {formatPublishDate(post.publishDate)}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>{post.author}</span>
                      </div>

                      <h2 className="font-display font-bold text-base sm:text-lg text-[#111827] truncate">
                        {post.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {confirmDeleteId === post.id ? (
                      <div className="flex items-center gap-2 bg-[#F5F7FA] border border-neutral-300 rounded-md px-3 py-1.5 text-xs">
                        <span className="font-medium text-[#111827]">
                          Delete permanently?
                        </span>
                        <button
                          type="button"
                          disabled={deletingId === post.id}
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1 bg-white border border-neutral-300 text-[#111827] rounded"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === post.id}
                          onClick={() => void handleDeleteConfirmed(post)}
                          className="px-2.5 py-1 bg-[#111827] text-white font-semibold rounded inline-flex items-center gap-1"
                        >
                          {deletingId === post.id && (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          )}
                          <span>Confirm</span>
                        </button>
                      </div>
                    ) : (
                      <>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="min-h-[38px] px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 text-[#111827] rounded-md hover:border-[#0E2B48] hover:text-[#0E2B48] inline-flex items-center gap-1.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>View</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(post)}
                          className="min-h-[38px] px-3 py-1.5 text-xs font-semibold bg-[#ECF4EF] border border-[#1E6B38]/30 text-[#1E6B38] rounded-md hover:bg-[#1E6B38] hover:text-white transition-colors inline-flex items-center gap-1.5"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(post.id)}
                          className="min-h-[38px] px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-neutral-200 text-[#111827]/80 rounded-md hover:border-[#111827] hover:text-[#111827] transition-colors inline-flex items-center gap-1.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <BlogEditorModal
        isOpen={editorOpen}
        editingPost={editingPost}
        onClose={() => setEditorOpen(false)}
        onSaved={handleSaved}
      />
    </>
  );
};

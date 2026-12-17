import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  AlertCircle,
  Image as ImageIcon,
  Loader2,
  Upload,
  CheckCircle2,
} from 'lucide-react';
import {
  DEFAULT_BLOG_CATEGORIES,
  createBlogPost,
  updateBlogPost,
} from '../services/blogStore';
import { useAdminAuth } from '../context/AdminAuthContext';
import { BlogPost } from '../types/blog';
import { MediaImage } from './BrandMark';

interface BlogEditorModalProps {
  isOpen: boolean;
  editingPost?: BlogPost | null;
  onClose: () => void;
  onSaved: (savedPost: BlogPost, mode: 'create' | 'edit') => void;
}

const QUICK_IMAGE_OPTIONS = [
  {
    label: 'Civic Leaders',
    url: 'https://reformalliance.ng/images/blog/why-civic-discipline-must-precede-national-renewal.jpg',
  },
  {
    label: 'Civic Dialogue',
    url: 'https://reformalliance.ng/images/blog/community-dialogue-forum.jpg',
  },
  {
    label: 'Community Outreach',
    url: 'https://reformalliance.ng/images/blog/building-clean-and-safe-wards-through-citizen-service.jpg',
  },
  {
    label: 'Empowerment Workshop',
    url: 'https://reformalliance.ng/images/blog/women-and-youth-at-the-centre-of-community-renewal.jpg',
  },
  {
    label: 'Civic Plaza',
    url: 'https://reformalliance.ng/images/blog/why-fact-verification-is-a-patriotic-duty.jpg',
  },
  {
    label: 'Policy Research',
    url: 'https://reformalliance.ng/images/blog/field-notes-kwara-goldmines-and-inclusive-local-growth.jpg',
  },
];

const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);
const MAX_INPUT_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_UPLOAD_DIMENSION = 1280;

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isUploadedDataImageUrl(value: string): boolean {
  return /^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(
    value.trim()
  );
}

function isValidImageUrlOrPath(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (isUploadedDataImageUrl(trimmed)) return true;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image file.'));
      }
    };
    reader.onerror = () =>
      reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(file);
  });
}

async function processUploadedImageFile(file: File): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type.toLowerCase())) {
    throw new Error(
      'Please choose a JPG, PNG, WebP, or GIF image file.'
    );
  }
  if (file.size > MAX_INPUT_FILE_BYTES) {
    throw new Error('Image file is too large. Maximum size is 10 MB.');
  }

  const rawDataUrl = await readFileAsDataUrl(file);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const { naturalWidth, naturalHeight } = img;
      if (!naturalWidth || !naturalHeight) {
        reject(new Error('The selected file does not appear to be a valid image.'));
        return;
      }

      const tryEncode = (maxDim: number, quality: number): string => {
        const scale = Math.min(1, maxDim / naturalWidth, maxDim / naturalHeight);
        const targetWidth = Math.max(1, Math.round(naturalWidth * scale));
        const targetHeight = Math.max(1, Math.round(naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return rawDataUrl;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        return canvas.toDataURL('image/jpeg', quality);
      };

      const attempts: [number, number][] = [
        [MAX_UPLOAD_DIMENSION, 0.84],
        [MAX_UPLOAD_DIMENSION, 0.72],
        [1080, 0.72],
        [960, 0.64],
        [800, 0.56],
      ];

      let encoded = rawDataUrl;
      for (const [dim, quality] of attempts) {
        encoded = tryEncode(dim, quality);
        if (encoded.length <= 580_000) {
          resolve(encoded);
          return;
        }
      }
      resolve(encoded);
    };
    img.onerror = () =>
      reject(new Error('Could not decode the selected image file.'));
    img.src = rawDataUrl;
  });
}

export const BlogEditorModal: React.FC<BlogEditorModalProps> = ({
  isOpen,
  editingPost = null,
  onClose,
  onSaved,
}) => {
  const { authenticated } = useAdminAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [publishDate, setPublishDate] = useState(getTodayDateString());
  const [categorySelect, setCategorySelect] = useState<string>(
    DEFAULT_BLOG_CATEGORIES[0]
  );
  const [customCategory, setCustomCategory] = useState('');
  const [featuredImageUrl, setFeaturedImageUrl] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [author, setAuthor] = useState('The Reform Alliance Editorial');
  const [contentBody, setContentBody] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    if (editingPost) {
      setTitle(editingPost.title);
      setPublishDate(editingPost.publishDate || getTodayDateString());
      if (DEFAULT_BLOG_CATEGORIES.includes(editingPost.category)) {
        setCategorySelect(editingPost.category);
        setCustomCategory('');
      } else {
        setCategorySelect('__custom__');
        setCustomCategory(editingPost.category);
      }
      setFeaturedImageUrl(editingPost.featuredImageUrl);
      setUploadedFileName(
        isUploadedDataImageUrl(editingPost.featuredImageUrl)
          ? 'Uploaded image'
          : ''
      );
      setAuthor(editingPost.author || 'The Reform Alliance Editorial');
      setContentBody(editingPost.contentBody);
    } else {
      setTitle('');
      setPublishDate(getTodayDateString());
      setCategorySelect(DEFAULT_BLOG_CATEGORIES[0]);
      setCustomCategory('');
      setFeaturedImageUrl('');
      setUploadedFileName('');
      setAuthor('The Reform Alliance Editorial');
      setContentBody('');
    }
    setErrors({});
    setSubmitError(null);
    setIsSaving(false);
    setIsProcessingImage(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [isOpen, editingPost]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSaving && !isProcessingImage) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, isSaving, isProcessingImage, onClose]);

  if (!isOpen) return null;

  const resolvedCategory =
    categorySelect === '__custom__' ? customCategory.trim() : categorySelect;

  const wordCount = contentBody.trim().split(/\s+/).filter(Boolean).length;
  const hasUploadedImage = isUploadedDataImageUrl(featuredImageUrl);

  const handleImageFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setIsProcessingImage(true);
    setErrors((prev) => ({ ...prev, featuredImageUrl: '' }));
    setSubmitError(null);

    try {
      const dataUrl = await processUploadedImageFile(file);
      setFeaturedImageUrl(dataUrl);
      setUploadedFileName(file.name);
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        featuredImageUrl:
          err instanceof Error
            ? err.message
            : 'Unable to process the selected image.',
      }));
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleClearFeaturedImage = () => {
    setFeaturedImageUrl('');
    setUploadedFileName('');
    if (errors.featuredImageUrl) {
      setErrors((prev) => ({ ...prev, featuredImageUrl: '' }));
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessingImage || isSaving) return;
    setSubmitError(null);
    const nextErrors: Record<string, string> = {};

    if (!title.trim() || title.trim().length < 3) {
      nextErrors.title = 'Please enter a blog title (at least 3 characters).';
    }
    if (!publishDate) {
      nextErrors.publishDate = 'Please select a publish date.';
    }
    if (!resolvedCategory) {
      nextErrors.category = 'Please choose or enter a category.';
    }
    if (!isValidImageUrlOrPath(featuredImageUrl)) {
      nextErrors.featuredImageUrl =
        'Enter a valid image URL (https://, http://, or /) or upload an image file.';
    }
    if (!contentBody.trim() || contentBody.trim().length < 20) {
      nextErrors.contentBody =
        'Please write your blog content body (at least 20 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (!authenticated) {
      setSubmitError('Please sign in to the Admin Panel to save changes.');
      return;
    }

    const payload = {
      title,
      publishDate,
      category: resolvedCategory,
      featuredImageUrl,
      imageAssetId: editingPost?.imageAssetId,
      contentBody,
      author,
    };

    setIsSaving(true);
    try {
      if (editingPost) {
        const updated = await updateBlogPost(editingPost.id, payload);
        onSaved(updated, 'edit');
      } else {
        const created = await createBlogPost(payload);
        onSaved(created, 'create');
      }
      onClose();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to save blog post.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={editingPost ? 'Edit Blog Post' : 'Add New Blog Post'}
    >
      <div
        className="fixed inset-0 bg-[#111827]/65 backdrop-blur-xs"
        onClick={() => !isSaving && onClose()}
      />

      <div className="relative w-full max-w-3xl bg-white rounded-lg border border-neutral-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#0E2B48] text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-[#CAA446]">
              Secretariat Blog Editor
            </p>
            <h2 className="font-display font-bold text-lg sm:text-xl text-white">
              {editingPost ? 'Edit Blog Post' : 'Add New Blog Post'}
            </h2>
          </div>

          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            aria-label="Close blog editor"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-md text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="overflow-y-auto p-6 space-y-5"
        >
          {submitError && (
            <div className="p-3.5 rounded-md bg-[#FDF8EC] border border-[#B58E31]/60 text-xs sm:text-sm text-[#111827] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#856514] shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Title */}
          <div>
            <label
              htmlFor="blog-title"
              className="block text-sm font-semibold text-[#111827] mb-1.5"
            >
              Blog Title *
            </label>
            <input
              id="blog-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
              }}
              placeholder="Enter a clear, compelling headline..."
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
            />
            {errors.title && (
              <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
                <span>{errors.title}</span>
              </p>
            )}
          </div>

          {/* Publish Date & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="blog-publish-date"
                className="block text-sm font-semibold text-[#111827] mb-1.5"
              >
                Publish Date *
              </label>
              <input
                id="blog-publish-date"
                type="date"
                value={publishDate}
                onChange={(e) => {
                  setPublishDate(e.target.value);
                  if (errors.publishDate)
                    setErrors((prev) => ({ ...prev, publishDate: '' }));
                }}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
              />
              {errors.publishDate && (
                <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
                  <span>{errors.publishDate}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="blog-category"
                className="block text-sm font-semibold text-[#111827] mb-1.5"
              >
                Category *
              </label>
              <select
                id="blog-category"
                value={categorySelect}
                onChange={(e) => {
                  setCategorySelect(e.target.value);
                  if (errors.category)
                    setErrors((prev) => ({ ...prev, category: '' }));
                }}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
              >
                {DEFAULT_BLOG_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value="__custom__">Other (Enter custom category)</option>
              </select>

              {categorySelect === '__custom__' && (
                <input
                  type="text"
                  value={customCategory}
                  onChange={(e) => {
                    setCustomCategory(e.target.value);
                    if (errors.category)
                      setErrors((prev) => ({ ...prev, category: '' }));
                  }}
                  placeholder="Enter custom category name"
                  aria-label="Custom category name"
                  className="mt-2 w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
                />
              )}

              {errors.category && (
                <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
                  <span>{errors.category}</span>
                </p>
              )}
            </div>
          </div>

          {/* Author & Featured Image */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="blog-author"
                className="block text-sm font-semibold text-[#111827] mb-1.5"
              >
                Author / Directorate
              </label>
              <input
                id="blog-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="The Reform Alliance Editorial"
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="blog-image-url"
                className="block text-sm font-semibold text-[#111827] mb-1.5"
              >
                Featured Image (Upload or URL)
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageFileChange}
                className="sr-only"
                aria-label="Upload blog featured image file"
              />

              <div className="flex items-stretch gap-2">
                {hasUploadedImage ? (
                  <div className="flex-1 min-w-0 min-h-[44px] px-3 py-2 bg-[#ECF4EF] border border-[#1E6B38]/35 rounded-md flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#111827] truncate">
                      <CheckCircle2 className="w-4 h-4 text-[#1E6B38] shrink-0" />
                      <span className="truncate">
                        {uploadedFileName || 'Uploaded image ready'}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={handleClearFeaturedImage}
                      className="text-xs font-semibold text-[#0E2B48] hover:underline shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <input
                    id="blog-image-url"
                    type="text"
                    value={featuredImageUrl}
                    onChange={(e) => {
                      setFeaturedImageUrl(e.target.value);
                      setUploadedFileName('');
                      if (errors.featuredImageUrl)
                        setErrors((prev) => ({ ...prev, featuredImageUrl: '' }));
                    }}
                    placeholder="https://example.com/image.jpg"
                    className="flex-1 min-w-0 min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
                  />
                )}

                <button
                  type="button"
                  disabled={isProcessingImage || isSaving}
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold bg-[#1E6B38] text-white rounded-md hover:bg-[#16522B] disabled:opacity-60 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  {isProcessingImage ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  <span>{isProcessingImage ? 'Uploading...' : 'Upload Image'}</span>
                </button>
              </div>

              {errors.featuredImageUrl && (
                <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
                  <span>{errors.featuredImageUrl}</span>
                </p>
              )}
            </div>
          </div>

          {/* Quick Image Presets + Live Image Preview */}
          <div className="bg-[#F5F7FA] border border-neutral-200 rounded-md p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#111827] inline-flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-[#1E6B38]" />
                <span>Featured Image Preview &amp; Movement Gallery Presets</span>
              </span>
              {featuredImageUrl && (
                <button
                  type="button"
                  onClick={handleClearFeaturedImage}
                  className="text-xs text-neutral-600 hover:text-[#111827] underline"
                >
                  Clear Image
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {QUICK_IMAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.url}
                  type="button"
                  onClick={() => {
                    setFeaturedImageUrl(opt.url);
                    setUploadedFileName('');
                    if (errors.featuredImageUrl)
                      setErrors((prev) => ({ ...prev, featuredImageUrl: '' }));
                  }}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded border transition-colors ${
                    featuredImageUrl === opt.url
                      ? 'bg-[#1E6B38] text-white border-[#1E6B38]'
                      : 'bg-white text-[#111827] border-neutral-200 hover:border-[#0E2B48]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {featuredImageUrl.trim() && isValidImageUrlOrPath(featuredImageUrl) && (
              <div className="aspect-[16/7] w-full rounded overflow-hidden border border-neutral-200 bg-white">
                <MediaImage
                  src={featuredImageUrl.trim()}
                  alt={title || 'Featured image preview'}
                  fallbackTitle="Image preview unavailable — check URL"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Content Body */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="blog-content-body"
                className="block text-sm font-semibold text-[#111827]"
              >
                Content Body *
              </label>
              <span className="text-xs text-neutral-500 tabular-nums">
                {wordCount} {wordCount === 1 ? 'word' : 'words'}
              </span>
            </div>
            <textarea
              id="blog-content-body"
              rows={9}
              value={contentBody}
              onChange={(e) => {
                setContentBody(e.target.value);
                if (errors.contentBody)
                  setErrors((prev) => ({ ...prev, contentBody: '' }));
              }}
              placeholder="Write the full blog post here. Use blank lines to separate paragraphs..."
              className="w-full px-3.5 py-2.5 text-sm leading-relaxed bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
            />
            {errors.contentBody && (
              <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
                <span>{errors.contentBody}</span>
              </p>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              disabled={isSaving || isProcessingImage}
              onClick={onClose}
              className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#111827] bg-[#F5F7FA] border border-neutral-200 rounded-md hover:bg-neutral-200/70 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving || isProcessingImage}
              className="min-h-[44px] px-6 py-2.5 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] disabled:opacity-60 transition-colors inline-flex items-center gap-2"
            >
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{editingPost ? 'Save Changes' : 'Publish Blog Post'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

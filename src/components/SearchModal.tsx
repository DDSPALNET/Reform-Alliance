import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import {
  CORE_VALUES,
  EVENTS_LIST,
  NEWS_ARTICLES,
  PROGRAMMES,
  SIX_PILLARS,
} from '../data/content';
import { getBlogExcerpt, useBlogPosts } from '../services/blogStore';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchEntry {
  id: string;
  title: string;
  section: string;
  description: string;
  path: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { posts: blogPosts } = useBlogPosts();

  const searchIndex = useMemo<SearchEntry[]>(() => {
    const pages: SearchEntry[] = [
      {
        id: 'page-home',
        title: 'Home — Reform Begins With Us',
        section: 'Page',
        description: 'Overview of The Reform Alliance, core values, national reach, and latest news.',
        path: '/',
      },
      {
        id: 'page-about',
        title: 'About Us — Vision, Mission & Leadership Structure',
        section: 'Page',
        description: 'Who we are, our story, directorates, and Secretariat structure.',
        path: '/about',
      },
      {
        id: 'page-pillars',
        title: 'What We Do / Our Pillars & Kwara Goldmines Thesis',
        section: 'Page',
        description: 'Six operational pillars, flagship programmes, and policy research.',
        path: '/pillars',
      },
      {
        id: 'page-join',
        title: 'Join Us / Membership Registration',
        section: 'Page',
        description: 'Three steps to join, commitments, skills needed, and Membership Pledge.',
        path: '/join',
      },
      {
        id: 'page-events',
        title: 'Events & Programmes Portal',
        section: 'Page',
        description: 'Civic dialogues, leadership bootcamps, community service, and youth summit.',
        path: '/events',
      },
      {
        id: 'page-news',
        title: 'News & Insights',
        section: 'Page',
        description: 'Press releases, policy insights, event reports, and opinion pieces.',
        path: '/news',
      },
      {
        id: 'page-blog',
        title: 'Blog — Movement Journal & Perspectives',
        section: 'Page',
        description: 'Community reflections, leadership essays, and editable blog articles.',
        path: '/blog',
      },
      {
        id: 'page-contact',
        title: 'Contact Us',
        section: 'Page',
        description: 'Official Secretariat emails, WhatsApp, contact form, and social media.',
        path: '/contact',
      },
      {
        id: 'page-donate',
        title: 'Donate / Support Us',
        section: 'Page',
        description: 'Support civic education, leadership training, and community outreach.',
        path: '/donate',
      },
      {
        id: 'page-privacy',
        title: 'Privacy Policy',
        section: 'Legal',
        description: 'How The Reform Alliance protects member privacy and personal data.',
        path: '/privacy-policy',
      },
      {
        id: 'page-terms',
        title: 'Terms of Membership',
        section: 'Legal',
        description: 'Membership caveat, conduct standards, and confidentiality rules.',
        path: '/terms',
      },
    ];

    const pillars: SearchEntry[] = SIX_PILLARS.map((p) => ({
      id: p.id,
      title: `${p.number}: ${p.title}`,
      section: 'Pillar',
      description: p.summary,
      path: `/pillars#${p.id}`,
    }));

    const values: SearchEntry[] = CORE_VALUES.map((v) => ({
      id: v.id,
      title: `Core Value — ${v.title}`,
      section: 'Value',
      description: v.description,
      path: '/#core-values',
    }));

    const programmes: SearchEntry[] = PROGRAMMES.map((pr) => ({
      id: pr.id,
      title: pr.title,
      section: 'Programme',
      description: pr.description,
      path: '/pillars#programmes',
    }));

    const articles: SearchEntry[] = NEWS_ARTICLES.map((a) => ({
      id: a.slug,
      title: a.title,
      section: a.category,
      description: a.excerpt,
      path: `/news/${a.slug}`,
    }));

    const events: SearchEntry[] = EVENTS_LIST.map((e) => ({
      id: e.id,
      title: e.title,
      section: 'Event',
      description: e.description,
      path: '/events',
    }));

    const blogs: SearchEntry[] = blogPosts.map((b) => ({
      id: b.id,
      title: b.title,
      section: `Blog · ${b.category}`,
      description: getBlogExcerpt(b.contentBody, 120),
      path: `/blog/${b.slug}`,
    }));

    return [
      ...pages,
      ...blogs,
      ...articles,
      ...pillars,
      ...programmes,
      ...events,
      ...values,
    ];
  }, [blogPosts]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 8);
    return searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
    );
  }, [query, searchIndex]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelect = (path: string) => {
    onClose();
    setQuery('');
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Site-wide search"
    >
      <div
        className="fixed inset-0 bg-[#111827]/65 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-white rounded-lg border border-neutral-200 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-200">
          <Search className="w-5 h-5 text-[#0E2B48] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, pillars, Kwara Goldmines, events, or articles..."
            className="w-full text-sm sm:text-base text-[#111827] placeholder:text-neutral-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded text-neutral-500 hover:text-[#111827] hover:bg-neutral-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-neutral-100">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="text-sm font-medium text-[#111827]">
                No matching content found for “{query}”.
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Try searching for “Civic Education”, “Kwara Goldmines”, “Membership”, or “Donate”.
              </p>
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.path)}
                className="w-full text-left px-5 py-3.5 hover:bg-[#F5F7FA] transition-colors flex items-center justify-between gap-4 group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#1E6B38] font-medium">
                    <span>{item.section}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#111827] group-hover:text-[#0E2B48] truncate mt-0.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-neutral-600 line-clamp-1 mt-0.5">
                    {item.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#0E2B48] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

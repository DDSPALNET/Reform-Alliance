import { BlogPost } from '../types/blog';

export const DEFAULT_BLOG_CATEGORIES = [
  'Civic Leadership',
  'Community Impact',
  'Governance & Policy',
  'Youth & Women',
  'Movement Voices',
];

export const SEED_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-why-civic-discipline-matters',
    slug: 'why-civic-discipline-must-precede-national-renewal',
    title: 'Why Civic Discipline Must Precede National Renewal',
    publishDate: '2026-04-12',
    category: 'Civic Leadership',
    featuredImageUrl:
      'https://reformalliance.ng/images/blog/why-civic-discipline-must-precede-national-renewal.jpg',
    author: 'The Reform Alliance Editorial',
    updatedAt: '2026-04-12T09:00:00.000Z',
    contentBody:
      'Lasting national development does not start inside distant chambers; it begins with how ordinary citizens uphold standards in their neighbourhoods, schools, and local institutions.\n\nAcross our 36 states and the FCT, The Reform Alliance continues to build practical habits of accountability—teaching members to document local service delivery, verify public facts before sharing them, and engage public offices with reasoned evidence rather than partisan noise.\n\nWhen thousands of young Nigerians and community elders adopt the same discipline, unity stops being a slogan and becomes an everyday civic infrastructure. Together, we reform. Together, we rise.',
  },
  {
    id: 'blog-kwara-goldmines-field-reflections',
    slug: 'field-notes-kwara-goldmines-and-inclusive-local-growth',
    title: 'Field Notes: Kwara Goldmines & Inclusive Local Growth',
    publishDate: '2026-04-02',
    category: 'Governance & Policy',
    featuredImageUrl:
      'https://reformalliance.ng/images/blog/field-notes-kwara-goldmines-and-inclusive-local-growth.jpg',
    author: 'Research & Policy Desk',
    updatedAt: '2026-04-02T10:30:00.000Z',
    contentBody:
      'State-level wealth creation requires looking closely at under-mapped economic assets, artisan livelihoods, and transparent environmental stewardship.\n\nThrough the Kwara Goldmines Thesis, researchers and community volunteers from The Reform Alliance are documenting how value chains in agriculture, solid minerals, and youth enterprise can retain more opportunity within local government areas.\n\nOur commitment remains non-partisan and constructive: equipping citizens and local stakeholders with clear briefs that turn mineral and agricultural potential into measurable human development.',
  },
  {
    id: 'blog-community-action-in-action',
    slug: 'building-clean-and-safe-wards-through-citizen-service',
    title: 'Building Clean and Safe Wards Through Citizen Service',
    publishDate: '2026-03-21',
    category: 'Community Impact',
    featuredImageUrl:
      'https://reformalliance.ng/images/blog/building-clean-and-safe-wards-through-citizen-service.jpg',
    author: 'Community Service Directorate',
    updatedAt: '2026-03-21T08:15:00.000Z',
    contentBody:
      'Every monthly Community Service Day reminds us that citizenship carries active responsibility. From clearing blocked drainage corridors to mentoring secondary school students on civic ethics, ward volunteers prove that service strengthens social trust.\n\nIn every state chapter, teams partner with market leaders, teachers, and youth associations without seeking campaign applause—because nation-building is steady, respectful, and shared work.',
  },
];

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  publishDate: string; // YYYY-MM-DD
  category: string;
  featuredImageUrl: string;
  imageAssetId?: string;
  contentBody: string;
  author: string;
  updatedAt: string;
}

export interface BlogPostInput {
  title: string;
  publishDate: string;
  category: string;
  featuredImageUrl: string;
  imageAssetId?: string;
  contentBody: string;
  author?: string;
}

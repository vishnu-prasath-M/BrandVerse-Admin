// Types matching the public site's data structure

export interface Example {
  id: string;
  slug: string;
  title: string;
  description: string;
  body: string;
  imageUrl: string;
  monthlyRevenue: number;
  createdAt: string;
  updatedAt: string;
  categories: Array<{
    id: string;
    name: string;
    slug: string;
  }>;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  createdAt?: string;
  updatedAt?: string;
  _count?: {
    examples: number;
  };
}

export interface Subscription {
  id: string;
  email: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string | null;
  createdAt: string;
  updatedAt: string;
}

// Legacy types (for backward compatibility)
export interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: 'published' | 'draft';
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  author: string;
  status: 'published' | 'draft';
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export interface Settings {
  siteName: string;
  siteDescription: string;
  siteLogo: string;
  contactEmail: string;
  socialMedia: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
  };
}

export interface Analytics {
  totalVisitors: number;
  totalPageViews: number;
  totalUsers: number;
  totalPages: number;
  totalPosts: number;
  monthlyData: Array<{
    month: string;
    visitors: number;
    pageViews: number;
  }>;
}

export type DropshippingExperience = 'Beginner' | 'Intermediate' | 'Expert';

export type AppView = 'home' | 'search' | 'aiBot' | 'profile';
export type SearchMode = 'name' | 'url' | 'image' | 'voice';

export interface AuthUser {
  fullName: string;
  email: string;
  phone: string;
  storeName: string;
  experience: DropshippingExperience;
}

export interface Category {
  name: string;
  image: string;
}

export interface Product {
    id: number;
    name: string;
    image: string;
    price: string;
    oldPrice?: string;
    rating?: number;
    deal?: boolean;
}

export interface ProductInsight {
  name: string;
  imageUrl?: string;
  productUrl?: string;
  activeAds: number;
  estimatedSalesVolumeRange: string;
  estimatedSalesVolumeValue: string;
  sellingPriceRangePercentage: string;
  competitionScore: number;
  competitionLevel: 'Low' | 'Medium' | 'High';
  rating: number;
  similarProducts: { name: string; category: string; image: string; }[];
  trendsData: { name: string; value: number }[];
}

export interface CommunityPost {
  id: number;
  user: {
    name: string;
    avatar: string;
  };
  product: {
    image: string;
    description: string;
  };
  stats: {
    likes: number;
    comments: number;
    bookmarks: number;
  };
}

export interface UserEngagementData {
  avatar: string;
  frequentlySearched: string[];
  savedProducts: { name: string; image: string; }[];
  likedPosts: CommunityPost[];
}

// FIX: Added missing TrendingProduct type for use in TrendingDashboard.tsx.
export interface TrendingProduct {
  rank: number;
  name: string;
  category: string;
  searchVolume: string;
  profitRange: string;
  competition: 'Low' | 'Medium' | 'High';
}

export interface ChatMessage {
  id: number;
  sender: 'user' | 'bot';
  text?: string;
  suggestions?: Product[];
  quickReplies?: string[];
  image?: string;
}
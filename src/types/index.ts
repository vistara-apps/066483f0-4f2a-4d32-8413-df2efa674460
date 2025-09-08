// User types based on data model specification
export interface User {
  userId: string; // Farcaster ID or similar
  stylePreferences: StylePreferences;
  createdAt?: string;
  updatedAt?: string;
}

export interface StylePreferences {
  brands: string[];
  fits: string[];
  aesthetics: string[];
  colors: string[];
  priceRange?: {
    min: number;
    max: number;
  };
  categories?: string[];
}

// Recommendation types based on data model specification
export interface Recommendation {
  recommendationId: string;
  userId: string;
  brandName: string;
  itemName: string;
  itemUrl: string;
  ecoImpactSummary: string;
  timestamp: string;
  imageUrl?: string;
  price?: number;
  category?: string;
  sustainabilityScore?: number;
}

// Component variant types
export interface ProfileFormVariant {
  mode: 'editMode' | 'viewMode';
}

export interface RecommendationCardVariant {
  variant: 'withImage' | 'compact';
}

export interface EcoTagVariant {
  variant: 'positive' | 'neutral';
}

// API response types
export interface OpenAIRecommendationResponse {
  recommendations: Array<{
    brandName: string;
    itemName: string;
    itemUrl: string;
    ecoImpactSummary: string;
    category: string;
    sustainabilityScore: number;
    price?: number;
  }>;
}

// Payment types
export interface PaymentTransaction {
  transactionId: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  timestamp: string;
  recommendationCount: number;
}

// UI State types
export interface AppState {
  user: User | null;
  recommendations: Recommendation[];
  isLoading: boolean;
  error: string | null;
  hasActiveSubscription: boolean;
  remainingRecommendations: number;
}

// Form types
export interface StyleProfileFormData {
  brands: string[];
  fits: string[];
  aesthetics: string[];
  colors: string[];
  priceRange: {
    min: number;
    max: number;
  };
  categories: string[];
}

// Eco-friendly brand data
export interface EcoBrand {
  name: string;
  description: string;
  sustainabilityScore: number;
  certifications: string[];
  categories: string[];
  website: string;
}

export interface StylePreferences {
  brands: string[];
  fits: string[];
  aesthetics: string[];
  colors: string[];
}

export interface User {
  userId: string;
  stylePreferences: StylePreferences;
}

export interface Recommendation {
  recommendationId: string;
  userId: string;
  brandName: string;
  itemName: string;
  itemUrl: string;
  ecoImpactSummary: string;
  timestamp: Date;
  price?: string;
  imageUrl?: string;
}

export interface EcoImpact {
  waterSaved: string;
  carbonReduction: string;
  sustainableMaterials: string[];
}

export type ViewMode = 'profile' | 'recommendations' | 'payment';

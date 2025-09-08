'use client';

import { Recommendation } from '@/lib/types';
import { ExternalLink, Leaf, Droplets, Recycle } from 'lucide-react';

interface RecommendationCardProps {
  recommendation: any; // Using any since we're getting data from OpenAI
  variant?: 'withImage' | 'compact';
  onViewMore?: () => void;
}

export function RecommendationCard({ 
  recommendation, 
  variant = 'withImage',
  onViewMore 
}: RecommendationCardProps) {
  const isCompact = variant === 'compact';

  return (
    <div className={`recommendation-card ${isCompact ? 'p-3' : 'p-6'}`}>
      {/* Brand and Item Name */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="eco-tag eco-tag-positive">
            <Leaf className="w-3 h-3 mr-1" />
            Eco-Friendly
          </span>
          {recommendation.priceRange && (
            <span className="text-sm font-medium text-text-secondary">
              {recommendation.priceRange}
            </span>
          )}
        </div>
        <h3 className={`font-semibold text-text-primary ${isCompact ? 'text-lg' : 'text-xl'}`}>
          {recommendation.itemName}
        </h3>
        <p className="text-primary font-medium">{recommendation.brandName}</p>
      </div>

      {/* Description */}
      {!isCompact && (
        <p className="text-text-secondary mb-4 leading-relaxed">
          {recommendation.description}
        </p>
      )}

      {/* Style Match */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-text-primary mb-2">
          Why it matches your style:
        </h4>
        <p className="text-sm text-text-secondary">
          {recommendation.styleMatch}
        </p>
      </div>

      {/* Eco Impact */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-text-primary mb-2 flex items-center">
          <Recycle className="w-4 h-4 mr-1 text-primary" />
          Environmental Impact:
        </h4>
        <div className="bg-green-50 p-3 rounded-lg">
          <p className="text-sm text-green-800">
            {recommendation.ecoImpact}
          </p>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onViewMore}
        className="w-full btn-secondary flex items-center justify-center"
      >
        <ExternalLink className="w-4 h-4 mr-2" />
        Learn More
      </button>
    </div>
  );
}

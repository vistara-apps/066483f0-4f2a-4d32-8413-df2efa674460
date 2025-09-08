'use client';

import { useState } from 'react';
import { STYLE_OPTIONS } from '@/lib/constants';
import { StylePreferences } from '@/lib/types';
import { Check, Leaf } from 'lucide-react';

interface ProfileFormProps {
  onSubmit: (preferences: StylePreferences) => void;
  initialPreferences?: StylePreferences;
  mode?: 'create' | 'edit';
}

export function ProfileForm({ 
  onSubmit, 
  initialPreferences,
  mode = 'create' 
}: ProfileFormProps) {
  const [preferences, setPreferences] = useState<StylePreferences>(
    initialPreferences || {
      brands: [],
      fits: [],
      aesthetics: [],
      colors: []
    }
  );

  const toggleSelection = (category: keyof StylePreferences, item: string) => {
    setPreferences(prev => ({
      ...prev,
      [category]: prev[category].includes(item)
        ? prev[category].filter(i => i !== item)
        : [...prev[category], item]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(preferences);
  };

  const isSelected = (category: keyof StylePreferences, item: string) => {
    return preferences[category].includes(item);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Leaf className="w-8 h-8 text-primary mr-2" />
          <h1 className="text-3xl font-bold text-text-primary">EcoStyle Match</h1>
        </div>
        <p className="text-text-secondary">
          {mode === 'create' 
            ? "Let's create your sustainable style profile"
            : "Update your style preferences"
          }
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Brands */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4 text-text-primary">
            Favorite Sustainable Brands
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {STYLE_OPTIONS.brands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => toggleSelection('brands', brand)}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isSelected('brands', brand)
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                }`}
              >
                {isSelected('brands', brand) && (
                  <Check className="w-4 h-4 inline mr-1" />
                )}
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* Fits */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4 text-text-primary">
            Preferred Fits
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {STYLE_OPTIONS.fits.map((fit) => (
              <button
                key={fit}
                type="button"
                onClick={() => toggleSelection('fits', fit)}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isSelected('fits', fit)
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                }`}
              >
                {isSelected('fits', fit) && (
                  <Check className="w-4 h-4 inline mr-1" />
                )}
                {fit}
              </button>
            ))}
          </div>
        </div>

        {/* Aesthetics */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4 text-text-primary">
            Style Aesthetics
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {STYLE_OPTIONS.aesthetics.map((aesthetic) => (
              <button
                key={aesthetic}
                type="button"
                onClick={() => toggleSelection('aesthetics', aesthetic)}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isSelected('aesthetics', aesthetic)
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                }`}
              >
                {isSelected('aesthetics', aesthetic) && (
                  <Check className="w-4 h-4 inline mr-1" />
                )}
                {aesthetic}
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4 text-text-primary">
            Color Preferences
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {STYLE_OPTIONS.colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => toggleSelection('colors', color)}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isSelected('colors', color)
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                }`}
              >
                {isSelected('colors', color) && (
                  <Check className="w-4 h-4 inline mr-1" />
                )}
                {color}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full btn-primary py-4 text-lg"
          disabled={
            preferences.brands.length === 0 &&
            preferences.fits.length === 0 &&
            preferences.aesthetics.length === 0 &&
            preferences.colors.length === 0
          }
        >
          {mode === 'create' ? 'Get My Eco Recommendations' : 'Update Profile'}
        </button>
      </form>
    </div>
  );
}

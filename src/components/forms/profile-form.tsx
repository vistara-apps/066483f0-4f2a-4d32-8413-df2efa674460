'use client'

import * as React from 'react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StylePreferences, ProfileFormVariant } from '@/types'
import { cn, validateStylePreferences } from '@/lib/utils'
import { X, Plus, Edit2, Check } from 'lucide-react'

interface ProfileFormProps extends ProfileFormVariant {
  initialPreferences?: StylePreferences
  onSave: (preferences: StylePreferences) => void
  onCancel?: () => void
  isLoading?: boolean
}

// Predefined options for quick selection
const BRAND_OPTIONS = [
  'Patagonia', 'Everlane', 'Reformation', 'Eileen Fisher', 'Kotn',
  'Girlfriend Collective', 'Thought Clothing', 'Outerknown', 'Pact', 'Organic Basics'
]

const FIT_OPTIONS = [
  'Slim', 'Regular', 'Relaxed', 'Oversized', 'Tailored', 'Loose', 'Fitted', 'Straight'
]

const AESTHETIC_OPTIONS = [
  'Minimalist', 'Bohemian', 'Professional', 'Casual', 'Trendy', 'Classic',
  'Edgy', 'Romantic', 'Sporty', 'Vintage', 'Modern', 'Elegant'
]

const COLOR_OPTIONS = [
  'Black', 'White', 'Gray', 'Navy', 'Beige', 'Brown', 'Green', 'Blue',
  'Pink', 'Red', 'Yellow', 'Purple', 'Orange', 'Cream', 'Olive', 'Burgundy'
]

const CATEGORY_OPTIONS = [
  'Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Activewear', 'Underwear',
  'Shoes', 'Accessories', 'Sleepwear', 'Swimwear'
]

export function ProfileForm({
  mode,
  initialPreferences,
  onSave,
  onCancel,
  isLoading = false,
}: ProfileFormProps) {
  const [preferences, setPreferences] = useState<StylePreferences>(
    initialPreferences || {
      brands: [],
      fits: [],
      aesthetics: [],
      colors: [],
      priceRange: { min: 50, max: 200 },
      categories: [],
    }
  )

  const [errors, setErrors] = useState<string[]>([])
  const [customInputs, setCustomInputs] = useState({
    brand: '',
    fit: '',
    aesthetic: '',
    color: '',
    category: '',
  })

  const handleSave = () => {
    const validation = validateStylePreferences(preferences)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setErrors([])
    onSave(preferences)
  }

  const addCustomItem = (type: keyof typeof customInputs, value: string) => {
    if (!value.trim()) return

    const trimmedValue = value.trim()
    const currentArray = preferences[type === 'brand' ? 'brands' : 
                                   type === 'fit' ? 'fits' :
                                   type === 'aesthetic' ? 'aesthetics' :
                                   type === 'color' ? 'colors' : 'categories'] as string[]

    if (!currentArray.includes(trimmedValue)) {
      setPreferences(prev => ({
        ...prev,
        [type === 'brand' ? 'brands' : 
         type === 'fit' ? 'fits' :
         type === 'aesthetic' ? 'aesthetics' :
         type === 'color' ? 'colors' : 'categories']: [...currentArray, trimmedValue]
      }))
    }

    setCustomInputs(prev => ({ ...prev, [type]: '' }))
  }

  const removeItem = (type: string, item: string) => {
    setPreferences(prev => ({
      ...prev,
      [type]: (prev[type as keyof StylePreferences] as string[]).filter(i => i !== item)
    }))
  }

  const togglePresetItem = (type: string, item: string) => {
    const currentArray = preferences[type as keyof StylePreferences] as string[]
    const isSelected = currentArray.includes(item)

    setPreferences(prev => ({
      ...prev,
      [type]: isSelected 
        ? currentArray.filter(i => i !== item)
        : [...currentArray, item]
    }))
  }

  if (mode === 'viewMode') {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-heading">Style Profile</CardTitle>
          {onCancel && (
            <Button variant="ghost" size="sm" onClick={onCancel}>
              <Edit2 className="h-4 w-4" />
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">Preferred Brands</h4>
            <div className="flex flex-wrap gap-2">
              {preferences.brands.map(brand => (
                <Badge key={brand} variant="secondary">{brand}</Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Preferred Fits</h4>
            <div className="flex flex-wrap gap-2">
              {preferences.fits.map(fit => (
                <Badge key={fit} variant="secondary">{fit}</Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Aesthetic Styles</h4>
            <div className="flex flex-wrap gap-2">
              {preferences.aesthetics.map(aesthetic => (
                <Badge key={aesthetic} variant="secondary">{aesthetic}</Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Favorite Colors</h4>
            <div className="flex flex-wrap gap-2">
              {preferences.colors.map(color => (
                <Badge key={color} variant="secondary">{color}</Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Price Range</h4>
            <p className="text-body text-text-secondary">
              ${preferences.priceRange?.min || 50} - ${preferences.priceRange?.max || 200}
            </p>
          </div>

          {preferences.categories && preferences.categories.length > 0 && (
            <div>
              <h4 className="font-medium mb-2">Categories</h4>
              <div className="flex flex-wrap gap-2">
                {preferences.categories.map(category => (
                  <Badge key={category} variant="secondary">{category}</Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-heading">Create Your Style Profile</CardTitle>
        <p className="text-body text-text-secondary">
          Tell us about your style preferences to get personalized eco-friendly recommendations.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {errors.length > 0 && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <ul className="text-sm text-red-600 space-y-1">
              {errors.map((error, index) => (
                <li key={index}>• {error}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Brands Section */}
        <div className="space-y-3">
          <h4 className="font-medium">Preferred Brands</h4>
          <div className="flex flex-wrap gap-2">
            {BRAND_OPTIONS.map(brand => (
              <Badge
                key={brand}
                variant={preferences.brands.includes(brand) ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => togglePresetItem('brands', brand)}
              >
                {brand}
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add custom brand..."
              value={customInputs.brand}
              onChange={(e) => setCustomInputs(prev => ({ ...prev, brand: e.target.value }))}
              onKeyPress={(e) => e.key === 'Enter' && addCustomItem('brand', customInputs.brand)}
            />
            <Button
              size="sm"
              onClick={() => addCustomItem('brand', customInputs.brand)}
              disabled={!customInputs.brand.trim()}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {preferences.brands.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {preferences.brands.map(brand => (
                <Badge key={brand} variant="secondary" className="gap-1">
                  {brand}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeItem('brands', brand)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Fits Section */}
        <div className="space-y-3">
          <h4 className="font-medium">Preferred Fits</h4>
          <div className="flex flex-wrap gap-2">
            {FIT_OPTIONS.map(fit => (
              <Badge
                key={fit}
                variant={preferences.fits.includes(fit) ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => togglePresetItem('fits', fit)}
              >
                {fit}
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add custom fit..."
              value={customInputs.fit}
              onChange={(e) => setCustomInputs(prev => ({ ...prev, fit: e.target.value }))}
              onKeyPress={(e) => e.key === 'Enter' && addCustomItem('fit', customInputs.fit)}
            />
            <Button
              size="sm"
              onClick={() => addCustomItem('fit', customInputs.fit)}
              disabled={!customInputs.fit.trim()}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {preferences.fits.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {preferences.fits.map(fit => (
                <Badge key={fit} variant="secondary" className="gap-1">
                  {fit}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeItem('fits', fit)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Aesthetics Section */}
        <div className="space-y-3">
          <h4 className="font-medium">Aesthetic Styles</h4>
          <div className="flex flex-wrap gap-2">
            {AESTHETIC_OPTIONS.map(aesthetic => (
              <Badge
                key={aesthetic}
                variant={preferences.aesthetics.includes(aesthetic) ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => togglePresetItem('aesthetics', aesthetic)}
              >
                {aesthetic}
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add custom aesthetic..."
              value={customInputs.aesthetic}
              onChange={(e) => setCustomInputs(prev => ({ ...prev, aesthetic: e.target.value }))}
              onKeyPress={(e) => e.key === 'Enter' && addCustomItem('aesthetic', customInputs.aesthetic)}
            />
            <Button
              size="sm"
              onClick={() => addCustomItem('aesthetic', customInputs.aesthetic)}
              disabled={!customInputs.aesthetic.trim()}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {preferences.aesthetics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {preferences.aesthetics.map(aesthetic => (
                <Badge key={aesthetic} variant="secondary" className="gap-1">
                  {aesthetic}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeItem('aesthetics', aesthetic)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Colors Section */}
        <div className="space-y-3">
          <h4 className="font-medium">Favorite Colors</h4>
          <div className="flex flex-wrap gap-2">
            {COLOR_OPTIONS.map(color => (
              <Badge
                key={color}
                variant={preferences.colors.includes(color) ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => togglePresetItem('colors', color)}
              >
                {color}
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add custom color..."
              value={customInputs.color}
              onChange={(e) => setCustomInputs(prev => ({ ...prev, color: e.target.value }))}
              onKeyPress={(e) => e.key === 'Enter' && addCustomItem('color', customInputs.color)}
            />
            <Button
              size="sm"
              onClick={() => addCustomItem('color', customInputs.color)}
              disabled={!customInputs.color.trim()}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {preferences.colors.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {preferences.colors.map(color => (
                <Badge key={color} variant="secondary" className="gap-1">
                  {color}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeItem('colors', color)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Price Range Section */}
        <div className="space-y-3">
          <h4 className="font-medium">Price Range</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-text-secondary">Minimum ($)</label>
              <Input
                type="number"
                min="0"
                max="10000"
                value={preferences.priceRange?.min || 50}
                onChange={(e) => setPreferences(prev => ({
                  ...prev,
                  priceRange: {
                    ...prev.priceRange,
                    min: parseInt(e.target.value) || 0,
                    max: prev.priceRange?.max || 200
                  }
                }))}
              />
            </div>
            <div>
              <label className="text-sm text-text-secondary">Maximum ($)</label>
              <Input
                type="number"
                min="0"
                max="10000"
                value={preferences.priceRange?.max || 200}
                onChange={(e) => setPreferences(prev => ({
                  ...prev,
                  priceRange: {
                    min: prev.priceRange?.min || 50,
                    max: parseInt(e.target.value) || 200
                  }
                }))}
              />
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="space-y-3">
          <h4 className="font-medium">Categories (Optional)</h4>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_OPTIONS.map(category => (
              <Badge
                key={category}
                variant={preferences.categories?.includes(category) ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => togglePresetItem('categories', category)}
              >
                {category}
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add custom category..."
              value={customInputs.category}
              onChange={(e) => setCustomInputs(prev => ({ ...prev, category: e.target.value }))}
              onKeyPress={(e) => e.key === 'Enter' && addCustomItem('category', customInputs.category)}
            />
            <Button
              size="sm"
              onClick={() => addCustomItem('category', customInputs.category)}
              disabled={!customInputs.category.trim()}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {preferences.categories && preferences.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {preferences.categories.map(category => (
                <Badge key={category} variant="secondary" className="gap-1">
                  {category}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeItem('categories', category)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button onClick={handleSave} disabled={isLoading} className="flex-1">
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Check className="h-4 w-4 mr-2" />
                Save Profile
              </>
            )}
          </Button>
          {onCancel && (
            <Button variant="outline" onClick={onCancel} disabled={isLoading}>
              Cancel
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

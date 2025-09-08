'use client'

import * as React from 'react'
import Image from 'next/image'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EcoTag } from '@/components/ui/eco-tag'
import { Recommendation, RecommendationCardVariant } from '@/types'
import { formatCurrency, getSustainabilityBadge, truncateText } from '@/lib/utils'
import { ExternalLink, Heart, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'

interface RecommendationCardProps extends RecommendationCardVariant {
  recommendation: Recommendation
  onLike?: (recommendationId: string) => void
  onShare?: (recommendation: Recommendation) => void
  isLiked?: boolean
  className?: string
}

export function RecommendationCard({
  variant,
  recommendation,
  onLike,
  onShare,
  isLiked = false,
  className,
}: RecommendationCardProps) {
  const sustainabilityBadge = getSustainabilityBadge(recommendation.sustainabilityScore || 80)

  const handleExternalClick = () => {
    window.open(recommendation.itemUrl, '_blank', 'noopener,noreferrer')
  }

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    onLike?.(recommendation.recommendationId)
  }

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation()
    onShare?.(recommendation)
  }

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className={className}
      >
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleExternalClick}>
          <CardContent className="p-4">
            <div className="flex gap-3">
              {recommendation.imageUrl && (
                <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={recommendation.imageUrl}
                    alt={recommendation.itemName}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
              )}
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-sm truncate">{recommendation.itemName}</h4>
                    <p className="text-xs text-text-secondary truncate">{recommendation.brandName}</p>
                  </div>
                  
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {recommendation.price && (
                      <span className="text-sm font-medium">
                        {formatCurrency(recommendation.price)}
                      </span>
                    )}
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleLike}>
                      <Heart className={`h-3 w-3 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="secondary" className={sustainabilityBadge.color}>
                    {sustainabilityBadge.label}
                  </Badge>
                  <EcoTag variant="positive" showIcon={false} className="text-xs">
                    {recommendation.sustainabilityScore || 80}%
                  </EcoTag>
                </div>
                
                <p className="text-xs text-text-secondary mt-1 line-clamp-2">
                  {truncateText(recommendation.ecoImpactSummary, 80)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-200 group">
        {recommendation.imageUrl && (
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={recommendation.imageUrl}
              alt={recommendation.itemName}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-200"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            
            {/* Overlay with actions */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
            <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <Button
                variant="secondary"
                size="icon"
                className="h-8 w-8 bg-white/90 hover:bg-white"
                onClick={handleLike}
              >
                <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              {onShare && (
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 bg-white/90 hover:bg-white"
                  onClick={handleShare}
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              )}
            </div>
            
            {/* Sustainability score badge */}
            <div className="absolute top-3 left-3">
              <EcoTag variant="positive" className="bg-white/90 backdrop-blur-sm">
                {recommendation.sustainabilityScore || 80}%
              </EcoTag>
            </div>
          </div>
        )}
        
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-heading leading-tight">
                {recommendation.itemName}
              </h3>
              <p className="text-caption text-text-secondary mt-1">
                {recommendation.brandName}
              </p>
            </div>
            
            {recommendation.price && (
              <div className="text-right flex-shrink-0">
                <p className="font-semibold text-heading">
                  {formatCurrency(recommendation.price)}
                </p>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2 mt-2">
            <Badge className={sustainabilityBadge.color}>
              {sustainabilityBadge.label}
            </Badge>
            {recommendation.category && (
              <Badge variant="outline" className="text-xs">
                {recommendation.category}
              </Badge>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div>
              <h4 className="text-sm font-medium text-text-primary mb-1">
                Environmental Impact
              </h4>
              <p className="text-body text-text-secondary leading-relaxed">
                {recommendation.ecoImpactSummary}
              </p>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="pt-0">
          <Button 
            onClick={handleExternalClick}
            className="w-full group/button"
          >
            <span>View Product</span>
            <ExternalLink className="h-4 w-4 ml-2 group-hover/button:translate-x-0.5 transition-transform" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

'use client';

import { Leaf, Award, Droplets } from 'lucide-react';

interface EcoTagProps {
  variant?: 'positive' | 'neutral';
  icon?: 'leaf' | 'award' | 'droplets';
  children: React.ReactNode;
}

export function EcoTag({ 
  variant = 'positive', 
  icon = 'leaf',
  children 
}: EcoTagProps) {
  const IconComponent = {
    leaf: Leaf,
    award: Award,
    droplets: Droplets
  }[icon];

  return (
    <span className={`eco-tag eco-tag-${variant}`}>
      <IconComponent className="w-3 h-3 mr-1" />
      {children}
    </span>
  );
}

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Leaf } from 'lucide-react'

const ecoTagVariants = cva(
  'inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        positive: 'bg-green-100 text-green-800 border border-green-200',
        neutral: 'bg-gray-100 text-gray-800 border border-gray-200',
      },
    },
    defaultVariants: {
      variant: 'positive',
    },
  }
)

export interface EcoTagProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof ecoTagVariants> {
  showIcon?: boolean
}

const EcoTag = React.forwardRef<HTMLDivElement, EcoTagProps>(
  ({ className, variant, showIcon = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(ecoTagVariants({ variant }), className)}
        {...props}
      >
        {showIcon && <Leaf className="h-3 w-3" />}
        {children}
      </div>
    )
  }
)
EcoTag.displayName = 'EcoTag'

export { EcoTag, ecoTagVariants }

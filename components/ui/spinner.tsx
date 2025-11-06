import * as React from 'react'
import { Loader2Icon } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface SpinnerProps extends React.ComponentProps<'svg'> {
  size?: 'sm' | 'md' | 'lg'
}

function Spinner({ size = 'sm', className, ...props }: SpinnerProps) {
  const sizeClass =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-8 w-8' : 'h-6 w-6'
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={cn(`${sizeClass} animate-spin`, className)}
      {...props}
    />
  )
}

export { Spinner }

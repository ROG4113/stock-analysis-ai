import React from 'react'

import { cn } from '@/lib/utils'
import { ExternalLink } from '@/components/external-link'

export function FooterText({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      className={cn(
        'px-2 text-center text-xs leading-normal text-muted-foreground',
        className
      )}
      {...props}
    >
      StockBot may generate insights that are subject to inaccuracies and should
      not be considered as financial or investment advice. Always conduct your
      own research before making investment decisions.
    </p>
  )
}

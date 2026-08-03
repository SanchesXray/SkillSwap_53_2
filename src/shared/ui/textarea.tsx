import * as React from 'react'

import { cn } from '@/shared/lib/utils'

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        data-slot="textarea"
        className={cn(
          'min-h-20 w-full resize-none rounded-lg border border-input bg-transparent px-5 py-3 text-base outline-none transition-colors shadow-none',
          'placeholder:text-base placeholder:text-muted-foreground',
          'focus:outline-none focus:border-ring focus:shadow-[0_0_0_3px_rgba(0,0,0,0.08)]',
          'focus-visible:outline-none',
          'aria-invalid:border-destructive',
          className,
        )}
        {...props}
      />
    )
  },
)
Textarea.displayName = 'Textarea'

export { Textarea }

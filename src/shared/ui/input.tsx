import * as React from 'react'
import { Input as InputPrimitive } from '@base-ui/react/input'

import { cn } from '@/shared/lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <InputPrimitive
        ref={ref}
        type={type}
        data-slot="input"
        className={cn(
          'h-12 w-full min-w-0 rounded-[12px] border border-[#69735D] bg-transparent px-5 py-3 text-base outline-none transition-colors shadow-none',
          'placeholder:text-muted-foreground',
          'focus:outline-none focus:border-ring focus:shadow-[0_0_0_3px_rgba(0,0,0,0.08)]',
          'focus-visible:outline-none',
          className,
        )}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'

export { Input }

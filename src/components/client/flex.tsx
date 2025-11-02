import { cn } from '@/lib/utils'
import { ReactNode, forwardRef } from 'react'

export const Flex = forwardRef<
  HTMLDivElement & {
    className?: string
  },
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children }, ref) => {
  return (
    <div ref={ref} className={cn('flex', className)}>
      {children}
    </div>
  )
})

Flex.displayName = 'Flex'

export function FlexCol({
  children,
  className
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn('flex flex-col', className)}>{children}</div>
}

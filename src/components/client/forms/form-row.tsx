import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

export function FormRow({
  children,
  className
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-4 md:flex-row', className)}>
      {children}
    </div>
  )
}

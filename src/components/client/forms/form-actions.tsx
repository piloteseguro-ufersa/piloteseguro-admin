import { Flex } from '../flex'
import { cn } from '@/lib/utils'

export function FormActions({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Flex
      className={cn('mt-3 space-x-2 border-t border-slate-200 pt-3', className)}
    >
      {children}
    </Flex>
  )
}

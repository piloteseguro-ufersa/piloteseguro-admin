import { cn } from '@/lib/utils'
import Balance from 'react-wrap-balancer'

function PageHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <section
      className={cn(
        'border-b-2 border-solid border-slate-200 text-2xl font-bold tracking-tight',
        className
      )}
      {...props}
    >
      {children}
    </section>
  )
}

function PageHeaderDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <Balance
      className={cn(
        'max-w-[750px] text-lg text-muted-foreground sm:text-xl',
        className
      )}
      {...props}
    />
  )
}

export { PageHeader, PageHeaderDescription }

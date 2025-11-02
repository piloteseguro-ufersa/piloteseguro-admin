import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from './tooltip'
import { cn } from '@/lib/utils'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef } from 'react'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background',
  {
    variants: {
      variant: {
        default:
          'bg-accent text-default-foreground border-[1px] shadow-md border-slate-800 border-input hover:bg-accent/40',
        destructive:
          'bg-rose-500 text-destructive-foreground drop-shadow hover:bg-destructive/70',
        outline:
          'border border-input hover:bg-accent hover:text-accent-foreground',
        primary:
          'bg-sky-600 text-primary-foreground drop-shadow hover:bg-sky-600/70',
        secondary:
          'bg-secondary text-secondary-foreground drop-shadow hover:bg-secondary/70',
        tertiary:
          'bg-sky-50 border border-sky-200 drop-shadow text-tertiary-foreground hover:bg-sky-100/70',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'underline-offset-4 hover:underline text-primary'
      },
      size: {
        default: 'h-10 py-2 px-4',
        xs: 'h-7 w-8 rounded-md',
        sm: 'h-9 px-3 rounded-md',
        lg: 'h-11 px-8 rounded-md'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  title?: string
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { title = '', className, variant, size, asChild = false, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Comp
              className={cn(buttonVariants({ variant, size, className }))}
              ref={ref}
              {...props}
            />
          </TooltipTrigger>
          {title && (
            <TooltipContent>
              <p>{title}</p>
            </TooltipContent>
          )}
        </Tooltip>
      </TooltipProvider>
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }

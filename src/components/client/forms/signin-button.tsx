import { Button, ButtonProps } from '../ui/button'
import IconSignin from '@/components/icons/sign-in'
import { forwardRef } from 'react'

export const SignInButton = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { title = '', className, variant, size, asChild = false, ...props },
    ref
  ) => {
    return (
      <Button
        variant={'primary'}
        className="gap-1 border-[1px] border-sky-300 bg-sky-600 font-bold text-sky-100 shadow-md shadow-sky-200/40 hover:bg-sky-500/90"
      >
        <IconSignin />
        <span>Entrar</span>
      </Button>
    )
  }
)

SignInButton.displayName = 'SaveButton'

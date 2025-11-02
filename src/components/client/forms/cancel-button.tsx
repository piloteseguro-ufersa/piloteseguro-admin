'use client'

import { Button, ButtonProps } from '../ui/button'
import IconCancel from '@/components/icons/cancel'
import { useRouter } from 'next/navigation'
import { forwardRef } from 'react'

export const CancelButton = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { title = '', className, variant, size, asChild = false, ...props },
    ref
  ) => {
    const router = useRouter()

    return (
      <Button
        tabIndex={128}
        type="button"
        variant={'default'}
        className="gap-1"
        onClick={() => {
          router.back()
        }}
      >
        <IconCancel />
        <span>Cancelar</span>
      </Button>
    )
  }
)

CancelButton.displayName = 'CancelButton'

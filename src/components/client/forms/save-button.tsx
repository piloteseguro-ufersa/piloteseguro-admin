import { Button, ButtonProps } from '../ui/button'
import IconSave from '@/components/icons/save'
import { forwardRef } from 'react'

export const SaveButton = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { title = '', className, variant, size, asChild = false, ...props },
    ref
  ) => {
    return (
      <Button
        variant={'primary'}
        className="gap-1 border-[1px] border-green-600/30 bg-green-50 font-bold text-green-800 shadow-md hover:bg-green-100/90"
        {...props}
      >
        <IconSave />
        <span>Salvar</span>
      </Button>
    )
  }
)

SaveButton.displayName = 'SaveButton'

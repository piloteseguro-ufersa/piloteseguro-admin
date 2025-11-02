'use client'

import IconArrowBack from '../icons/arrow-back'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'

export function BackButton() {
  const router = useRouter()

  return (
    <Button
      onClick={() => {
        router.back()
      }}
      variant={'default'}
      size={'sm'}
      className="mb-[-10px] mr-2 h-8 self-end rounded-b-none border-slate-300 bg-slate-100 text-slate-500 hover:bg-slate-200"
    >
      <IconArrowBack />
      Voltar
    </Button>
  )
}

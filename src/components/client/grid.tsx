'use client'

import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

export function Grid({
  children,
  className
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col md:grid md:grid-cols-2', className)}>
      {children}
    </div>
  )
}

export function GridItem({
  children,
  className,
  colSpan
}: {
  children: ReactNode
  className?: string
  colSpan: number
}) {
  return (
    <div className={cn(`md:col-span-` + colSpan, 'space-y-1', className)}>
      {children}
    </div>
  )
}

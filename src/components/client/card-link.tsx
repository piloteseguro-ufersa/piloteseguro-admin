'use client'

import { checkRole } from '@/lib/rbac'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { ReactElement } from 'react'
import InlineSVG from 'react-inlinesvg'

interface CardLinkProps {
  href: string
  icon?: ReactElement | string
  title: string
}

export function CardLink({ href, icon, title }: CardLinkProps) {
  const session = useSession()

  if (checkRole(session?.data?.user as any, href))
    return (
      <Link
        href={href}
        passHref
        className="flex flex-col items-center justify-center 
        space-x-2 rounded-lg border border-b-4 p-4 py-8 font-semibold 
        shadow-md hover:border-b-4 hover:border-b-sky-600 hover:text-sky-600 lg:flex-row
      "
      >
        <div className="text-2xl">
          {typeof icon === 'string' ? (
            <InlineSVG width={36} height={36} src={icon} />
          ) : (
            icon
          )}
        </div>
        <div className="text-xs md:text-base lg:text-xl">{title}</div>
      </Link>
    )
}

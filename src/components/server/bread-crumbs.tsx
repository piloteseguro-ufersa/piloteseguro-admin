'use client'

import { BackButton } from '../client/back-button'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink
} from '../client/ui/breadcrumb'
import IconHome from '../icons/sidebar/home'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function BreadCrumbs() {
  const urlChunks = usePathname().slice(1).split('/')
  const actual = urlChunks.pop()

  let path = '/'

  return (
    <>
      <Breadcrumb>
        <BreadcrumbItem>
          <BreadcrumbLink
            as={Link}
            className="flex items-center gap-2"
            href={`${path}admin/`}
          >
            <IconHome className="h-4 w-4" />
            <span className="inline-block font-bold">Início</span>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {urlChunks.map((item, idx) => {
          path += `${item}/`
          return (
            <BreadcrumbItem key={idx} className="hidden md:flex">
              <BreadcrumbLink as={Link} href={path} className="capitalize">
                {item}
              </BreadcrumbLink>
            </BreadcrumbItem>
          )
        })}

        <BreadcrumbItem isCurrentPage className="capitalize">
          <BreadcrumbLink as={Link} href={`${path}/${actual}`}>
            {actual}
          </BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>
      <BackButton />
    </>
  )
}

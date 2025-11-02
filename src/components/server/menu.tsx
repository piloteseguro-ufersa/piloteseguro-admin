'use client'

import { checkRole } from '@/lib/rbac'
import { cn } from '@/lib/utils'
import { User } from 'next-auth'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ReactElement, useState } from 'react'
import { Flex } from '../client/flex'
import { Button } from '../client/ui/button'
import IconChevronDown from '../icons/sidebar/chevron-down'
import IconChevronRight from '../icons/sidebar/chevron-right'
import IconHome from '../icons/sidebar/home'
import { menuItems } from './sidebar'

export interface MenuItem {
  title: string
  icon?: ReactElement
  href: string
  items?: MenuItem[]
  isOpen?: boolean
  user?: Partial<User>
}

export interface MenuGroupProps {
  title: string
  items: MenuItem[]
  icon?: ReactElement | string
  href: string
  isOpen?: boolean
  user?: User
}

export function MenuGroup({
  items,
  title,
  icon,
  href,
  isOpen = false,
  user
}: MenuGroupProps) {
  const [open, setOpen] = useState(isOpen)
  const path = usePathname()

  if (checkRole(user as User, href))
    return (
      <div>
        <Flex
          className={cn(
            `h-8 w-full justify-between gap-x-2
            rounded-none border-slate-200 font-medium text-slate-600 hover:bg-transparent`,
            open && 'shadow-sm shadow-orange-500/40',
            href === path && 'text-orange-600'
          )}
        >
          <Link href={href} passHref className="w-full">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start hover:bg-transparent hover:text-sky-600"
            >
              <Flex className="items-center gap-x-2">
                {icon}
                {title}
              </Flex>
            </Button>
          </Link>
          <Button
            variant={'ghost'}
            size={'sm'}
            onClick={() => setOpen(!open)}
            className="hover:bg-transparent hover:text-sky-600"
          >
            {open ? <IconChevronDown /> : <IconChevronRight />}
          </Button>
        </Flex>
        <div
          className={cn(
            `ml-2 border-l-[1px] border-slate-100`,
            !open && 'hidden'
          )}
        >
          {items.map((item, idx) => {
            return (
              <MenuItem
                key={idx}
                title={item.title}
                icon={item.icon}
                href={item.href}
                user={user}
              />
            )
          })}
        </div>
      </div>
    )
}

export function MenuItem({ href, icon, title, items, user }: MenuItem) {
  const path = usePathname()

  if (checkRole(user as User, href))
    return (
      <Link
        href={href}
        passHref
        className={`${href === '#' ? 'cursor-not-allowed' : ''}`}
      >
        <Button
          disabled={href === '#'}
          variant="ghost"
          size="sm"
          className={cn(
            `h-8 w-full justify-start gap-x-2 rounded-none font-medium 
                  text-slate-600 hover:bg-transparent hover:text-sky-600`,
            href === path && 'text-orange-600'
          )}
        >
          {icon}
          {title}
        </Button>
      </Link>
    )
}

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({ className }: SidebarProps) {
  const session = useSession()

  return (
    <div className={cn('pb-4', className)}>
      <div className="flex-1 px-2 py-4">
        <MenuItem
          key={0}
          title={'Início'}
          icon={<IconHome />}
          href={'/admin'}
          user={session.data?.user}
        />

        {session.status !== 'loading' &&
          menuItems.map((item, idx) => {
            if (item.items) {
              return (
                <MenuGroup
                  key={idx}
                  icon={item.icon}
                  title={item.title}
                  items={item.items || []}
                  href={item.href}
                  isOpen={item.isOpen}
                  user={session.data?.user as any}
                />
              )
            } else {
              return (
                <MenuItem
                  key={idx}
                  title={item.title}
                  icon={item.icon}
                  href={item.href || '#'}
                  user={session.data?.user as any}
                />
              )
            }
          })}
      </div>
    </div>
  )
}

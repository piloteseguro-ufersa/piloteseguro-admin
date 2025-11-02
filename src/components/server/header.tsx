import { cn } from '@/lib/utils'
import Link from 'next/link'
import { UserNav } from './user-nav'

export function Header() {
  return (
    <div className="border-b shadow-md">
      <div className="my-3 flex h-16 items-center px-4 py-8">
        <Link href={'/admin'}>
          <img
            src="/logo-light.png"
            alt="UFERSA Digital"
            className={cn(
              'my-2 object-cover py-8 transition-all hover:scale-110 md:h-36'
            )}
          />
        </Link>
        <div className="ml-auto flex items-center">
          <UserNav />
        </div>
      </div>
    </div>
  )
}

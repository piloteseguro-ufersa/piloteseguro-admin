import { cn } from '@/lib/utils'

export function PublicHeader() {
  return (
    <div className="border-b shadow-md">
      <div className="my-3 flex h-16 items-center px-4 py-8">
        <img
          src="/logo-light.png"
          alt="Pilote Seguro"
          className={cn(
            'my-2 object-cover py-8 transition-all hover:scale-110 md:h-36'
          )}
        />
      </div>
    </div>
  )
}

'use client'

import { Button } from '../client/ui/button'
import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from '@/components/client/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/client/ui/dropdown-menu'
import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export function UserNav() {
  const { data: session }: any = useSession()
  const router = useRouter()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-12 rounded-full bg-slate-100/80 p-0 shadow-md shadow-slate-300 hover:opacity-80 md:pr-2"
        >
          <Avatar className="h-12 w-12">
            <AvatarImage src="/avatars/default-user.png" alt="" />
            <AvatarFallback>AS</AvatarFallback>
          </Avatar>
          <div className="hidden flex-col space-y-1 p-2 text-left md:flex">
            <p className="text-sm font-medium leading-none text-slate-600">
              {session?.user && session.user.name}
            </p>
            <p className="text-xs leading-none text-slate-400">
              {session?.user && session.user.email}
            </p>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="flex items-center gap-2 font-normal">
          <Avatar className="h-12 w-12">
            <AvatarImage src="/avatars/default-user.png" alt="" />
            <AvatarFallback>AS</AvatarFallback>
          </Avatar>
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">
              {session?.user && session.user.name}
            </p>
            <p className="text-xs leading-none text-muted-foreground">
              {session?.user && session.user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup
          onClick={() =>
            router.push(
              `/admin/administracao/usuarios/perfil/${
                session?.user && session.user.id
              }`
            )
          }
        >
          <DropdownMenuItem>
            <span>Perfil</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuItem onClick={() => signOut()}>Sair</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

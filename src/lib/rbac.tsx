import { routesRoles } from '@/config/routes'
import { User } from 'next-auth'
import { JWT } from 'next-auth/jwt'

export function checkRole(token: User | JWT | undefined, path: string) {
  const roles = routesRoles.get(path)

  if (roles && token?.role && token.role.code) {
    return roles.some((role: string) => token?.role.code === role)
  } else {
    return true
  }
}

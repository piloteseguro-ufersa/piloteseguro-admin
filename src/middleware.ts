// export { default } from 'next-auth/middleware'

import { JWT } from 'next-auth/jwt'
import { withAuth } from 'next-auth/middleware'
import { checkRole } from './lib/rbac'

export default withAuth({
  callbacks: {
    authorized: ({ req, token }) => {
      return checkRole(token as JWT, req.nextUrl.pathname)
    }
  }
})

export const config = {
  matcher: ['/admin']
}

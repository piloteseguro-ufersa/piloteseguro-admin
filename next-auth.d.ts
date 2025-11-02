// Ref: https://next-auth.js.org/getting-started/typescript#module-augmentation
import { DefaultSession, DefaultUser } from 'next-auth'
import { DefaultJWT } from 'next-auth/jwt'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      role: {
        id: string
        name: string
        code: string
      }
      personId: string
    } & DefaultSession
  }

  interface User extends DefaultUser {
    role: {
      id: string
      name: string
      code: string
    }
    personId: string
    error: boolean
    msg: string
    error_code: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    role: {
      id: string
      name: string
      code: string
    }
    personId: string
  }
}

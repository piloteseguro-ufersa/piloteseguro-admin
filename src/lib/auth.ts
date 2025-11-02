import { prisma } from '@/lib/prisma'
import type { NextAuthOptions, Session, User } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { RedirectType } from 'next/dist/client/components/redirect'
import { redirect } from 'next/navigation'
import { comparePass } from './utils'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: {
          label: 'E-mail',
          type: 'text',
          placeholder: 'email@domain.com'
        },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials: any, req: any): Promise<any> {
        const user = await prisma.user.findFirst({
          where: {
            email: credentials.email
          },
          include: { person: true, role: true }
        })

        if (user && user.status == 'PENDING') {
          return {
            error: true,
            msg: 'O usuário ainda não ativou seu cadastro',
            error_code: 'PENDING_USER'
          }
        }

        if (user && (await comparePass(credentials.password, user.password))) {
          const res = {
            id: user.id,
            personId: user.person?.id,
            name: user.person?.name,
            email: user.email,
            role: {
              id: user.role.id,
              name: user.role.name,
              code: user.role.code
            }
          }
          return res
        } else {
          return {
            error: true,
            msg: 'E-mail ou senha incorretos!',
            error_code: 'INVALID_CREDENTIALS'
          }
        }
      }
    })
  ],
  pages: {
    signIn: '/sign-in'
  },
  session: {
    maxAge: 24 * 60 * 60 * 90 // A sessão expira em 90 dias
  },
  callbacks: {
    async signIn({ user }) {
      if (user?.error) {
        throw new Error(user?.error_code)
      }
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        const u = user as User

        return {
          ...token,
          id: u.id,
          personId: u.personId,
          role: u.role
        }
      }
      return token
    },
    async session({ session, token }: { session: Session; token: any }) {
      return {
        ...session,
        user: {
          ...session.user,
          id: token.id,
          personId: token.personId,
          role: token.role
        }
      }
    }
  }
}

export function authorize(session: any, roles: string[]) {
  if (!roles.includes(session.user.role)) {
    console.log(roles)
    console.log(session.user.role)
    redirect('/access-denied', RedirectType.push)
  }
}

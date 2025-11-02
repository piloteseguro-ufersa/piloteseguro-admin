import { authOptions } from '@/lib/auth'
import { getUserById } from '@/services/server/usuarios'
import { getServerSession } from 'next-auth/next'
import { NextResponse } from 'next/server'

export async function GET() {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json(
      {
        message: 'Usuário não autenticado!'
      },
      { status: 401 }
    )
  }
  const { user } = session

  const userData = await getUserById(user.id)
  return NextResponse.json(userData)
}

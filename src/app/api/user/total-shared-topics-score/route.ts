import { authOptions } from '@/lib/auth'
import { getTotalUserSharedTopics } from '@/services/server/usuarios'
import { getServerSession } from 'next-auth/next'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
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
  
  let response = await getTotalUserSharedTopics(user.id);

  return NextResponse.json(response)
}
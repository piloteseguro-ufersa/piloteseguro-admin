import { authOptions } from '@/lib/auth'
import { getLikesAndCommentsByTopic } from '@/services/server/usuarios'
import { getServerSession } from 'next-auth/next'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const topicId = <string>searchParams.get('topicId')
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json(
      {
        message: 'Usuário não autenticado!'
      },
      { status: 401 }
    )
  }

  const result = await getLikesAndCommentsByTopic(topicId);

  return NextResponse.json(result)
}
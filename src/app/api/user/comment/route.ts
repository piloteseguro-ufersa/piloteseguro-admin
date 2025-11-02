import { authOptions } from '@/lib/auth'
import {
  createUserScore,
  getScoreTypeByName,
  isUserScore
} from '@/services/server/score'
import { addComment, getCommentsByTopic } from '@/services/server/usuarios'
import { getServerSession } from 'next-auth/next'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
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

  // Verifica se o request tem corpo antes de tentar ler como JSON
  const contentLength = request.headers.get('content-length')

  if (!contentLength || parseInt(contentLength) === 0) {
    return new Response(
      JSON.stringify({ error: 'Corpo da requisição está vazio' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }

  const data = await request.json()

  if (!('comment' in data)) {
    return new Response(JSON.stringify({ error: 'Comment é obrigatório' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  if (!('topicId' in data)) {
    return new Response(JSON.stringify({ error: 'topicId é obrigatório' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  const result = await addComment(
    user.id,
    data.comment,
    data.topicId,
    data.parentId
  )

  const scoreType = await getScoreTypeByName('COMENTAR_AULA')
  if (scoreType) {
    const userScore = await isUserScore(
      scoreType.id,
      data.topicId,
      undefined,
      user.id
    )

    if (!userScore) {
      await createUserScore({
        userId: user.id,
        scoreTypeId: scoreType.id,
        topicId: data.topicId
      })
    }
  }
  return NextResponse.json({ result })
}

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

  const result = await getCommentsByTopic(topicId)

  return NextResponse.json(result)
}

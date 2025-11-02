import { authOptions } from '@/lib/auth'
import {
  createUserScore,
  getScoreTypeByName,
  isUserScore
} from '@/services/server/score'
import {
  getIsTopicSharedByUser,
  getSharedTopicById,
  shareTopic
} from '@/services/server/topic'
import { getServerSession } from 'next-auth/next'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json(
      { message: 'Usuário não autenticado!' },
      { status: 401 }
    )
  }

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

  const body = await request.json()

  if (!('topicId' in body)) {
    return new Response(JSON.stringify({ error: 'topicId é obrigatório' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  const { user } = session
  const { topicId } = body

  const sharedTopicExists = await getIsTopicSharedByUser(user.id, topicId)
  if (sharedTopicExists > 0) {
    return new Response(
      JSON.stringify({ error: 'O Tópico já foi compartilhado pelo usuário' }),
      {
        status: 409,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }

  const sharedTopic = await shareTopic(topicId, user.id)

  const scoreType = await getScoreTypeByName('COMPARTILHAR')

  if (scoreType) {
    const userScore = await isUserScore(
      scoreType.id,
      topicId,
      undefined,
      user.id
    )

    if (!userScore) {
      await createUserScore({
        userId: user.id,
        scoreTypeId: scoreType.id,
        topicId: topicId
      })
    }
  }

  return NextResponse.json({ sharedTopic })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sharedId = <string>searchParams.get('sharedId')
  let sharedTopics
  if (sharedId) sharedTopics = await getSharedTopicById(sharedId)
  //else topics = await getAllTopics()

  return NextResponse.json(sharedTopics)
}

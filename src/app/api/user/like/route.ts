import { authOptions } from '@/lib/auth'
import {
  createUserScore,
  getScoreTypeByName,
  isUserScore
} from '@/services/server/score'
import {
  countCommentLikes,
  countTopicLikes,
  createCommentUserLike,
  createTopicUserLike,
  getCommentLikeByUser,
  getTopicLikeByUser,
  removeCommentUserLike,
  removeTopicUserLike
} from '@/services/server/usuarios'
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

  if (!('likeType' in data)) {
    return new Response(JSON.stringify({ error: 'likeType é obrigatório' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  if (!('topicId' in data) && !('commentId' in data)) {
    return new Response(
      JSON.stringify({ error: 'É preciso informar o topicId ou commentId' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }

  let result

  if (data.topicId) {
    const topicLikeByUser = await getTopicLikeByUser(user.id, data.topicId)
    if (topicLikeByUser) {
      if (data.likeType == topicLikeByUser.likeType) {
        result = await removeTopicUserLike(topicLikeByUser.id)
        if (result.sucess) {
          result = topicLikeByUser
        }
      } else {
        await removeTopicUserLike(topicLikeByUser.id)
        result = await createTopicUserLike(user.id, data.topicId, data.likeType)
      }
    } else {
      result = await createTopicUserLike(user.id, data.topicId, data.likeType)
    }
    const scoreType = await getScoreTypeByName('CURTIR')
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
  }

  if (data.commentId) {
    const commentLikeByUser = await getCommentLikeByUser(
      user.id,
      data.commentId
    )
    if (commentLikeByUser) {
      if (data.likeType == commentLikeByUser.likeType) {
        result = await removeCommentUserLike(commentLikeByUser.id)
        if (result.sucess) {
          result = commentLikeByUser
        }
      } else {
        await removeCommentUserLike(commentLikeByUser.id)
        result = await createCommentUserLike(
          user.id,
          data.topicId,
          data.likeType
        )
      }
    } else {
      result = await createCommentUserLike(
        user.id,
        data.commentId,
        data.likeType
      )
    }
    const scoreType = await getScoreTypeByName('CURTIR')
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
  }

  return NextResponse.json({ result })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const topicId = <string>searchParams.get('topicId')
  const commentId = <string>searchParams.get('commentId')
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json(
      {
        message: 'Usuário não autenticado!'
      },
      { status: 401 }
    )
  }

  let result
  if (topicId) {
    result = await countTopicLikes(topicId)
  }
  if (commentId) {
    result = await countCommentLikes(commentId)
  }

  return NextResponse.json({ result })
}

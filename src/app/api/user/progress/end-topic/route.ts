import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getQuestionsByModule } from '@/services/server/questionnaire'
import {
  createUserScore,
  getScoreTypeByName,
  getUserScoreByTypeModule,
  isUserScore
} from '@/services/server/score'
import { getTopic, getTopicsByModule } from '@/services/server/topic'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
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

  const { topicId } = await request.json()

  if (!topicId) {
    return NextResponse.json(
      {
        message: 'É necessário passar o campo: topicId (string)'
      },
      { status: 400 }
    )
  }

  const topic = await prisma.topic.findUnique({
    where: {
      id: topicId
    }
  })

  if (!topic)
    return NextResponse.json(
      {
        message: 'Tópico inexistente!'
      },
      { status: 400 }
    )

  const startedProgress = await prisma.progress.findFirst({
    where: {
      userId: user.id,
      topicId,
      startedAt: { not: null }
    }
  })

  if (!startedProgress)
    return NextResponse.json(
      {
        message:
          'Esse tópico não foi iniciado ainda, inicie primeiro o tópico antes de finalizar'
      },
      { status: 400 }
    )
  //start topic
  const endedProgress = await prisma.progress.update({
    data: {
      endedAt: new Date(),
      finished: true
    },
    where: {
      id: startedProgress.id
    }
  })

  //insert userScore name: completar_aula
  const scoreType = await getScoreTypeByName('COMPLETAR_AULA')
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

  // Verifica se o módulo foi finalizado
  const myTopic = await getTopic(topicId)
  if (myTopic?.moduleId) {
    const questions = await getQuestionsByModule(myTopic?.moduleId)
    if (!(questions && questions.length > 0)) {
      let topicsByModule = await getTopicsByModule(myTopic?.moduleId)
      let userProgressByTypeModule: any = []
      if (scoreType) {
        userProgressByTypeModule = await getUserScoreByTypeModule(
          scoreType.id,
          myTopic?.moduleId,
          user.id
        )

        if (
          topicsByModule &&
          userProgressByTypeModule &&
          topicsByModule.length === userProgressByTypeModule.length
        ) {
          const scoreTypeFinishPhase =
            await getScoreTypeByName('COMPLETAR_FASE')
          if (scoreTypeFinishPhase) {
            const userScoreFinishPhase = await isUserScore(
              scoreTypeFinishPhase.id,
              topicId,
              undefined,
              user.id
            )
            if (!userScoreFinishPhase)
              await createUserScore({
                userId: user.id,
                scoreTypeId: scoreTypeFinishPhase.id,
                topicId: topicId
              })
          }
        }
      }
    }
  }

  return NextResponse.json(
    {
      endedProgress
    },
    { status: 200 }
  )
}

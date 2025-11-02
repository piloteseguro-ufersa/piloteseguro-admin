import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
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

  if (startedProgress)
    return NextResponse.json(
      {
        message:
          'Esse tópico já iniciou, não é possível iniciar duas vezes para o mesmo usuário!'
      },
      { status: 400 }
    )
  //start topic
  const progress = await prisma.progress.create({
    data: {
      userId: user.id,
      topicId
    }
  })

  return NextResponse.json(
    {
      progress
    },
    { status: 200 }
  )
}

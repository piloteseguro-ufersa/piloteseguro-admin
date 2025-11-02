import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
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

  //count all active course topics
  const allTopicsByActiveCourse = await prisma.course.findFirst({
    where: {
      active: true
    },
    include: {
      modules: {
        include: {
          _count: {
            select: { topics: true }
          }
        }
      }
    }
  })

  if (allTopicsByActiveCourse) {
    const topicNumberByModule = allTopicsByActiveCourse.modules.map((m) => {
      return m._count.topics
    })
    const totalTopics = topicNumberByModule.reduce(
      (accumulator, currentValue) => {
        return accumulator + currentValue
      },
      0
    )

    //get finalized topics by user
    const finalizedTopics = await prisma.progress.count({
      where: {
        userId: user.id,
        finished: true
      }
    })
    const percentFinalizedTopics = (finalizedTopics / totalTopics) * 100
    return NextResponse.json(
      {
        percentFinalizedTopics: percentFinalizedTopics.toFixed(2) + '%'
      },
      { status: 200 }
    )
  }
}

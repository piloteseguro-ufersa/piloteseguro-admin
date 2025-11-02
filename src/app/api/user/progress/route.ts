import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const moduleId = <string>searchParams.get('moduleId')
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
  let userProgress
  if (!moduleId) {
    userProgress = await prisma.progress.findMany({
      where: {
        userId: user.id
      },
      include: { topic: true }
    })
  } else {
    userProgress = await prisma.progress.findMany({
      where: {
        userId: user.id,
        topic: {
          moduleId
        }
      },
      orderBy: {
        topic: {
          order: 'asc'
        }
      },
      include: {
        topic: true
      }
    })
  }

  return NextResponse.json(
    {
      userProgress
    },
    { status: 200 }
  )
}

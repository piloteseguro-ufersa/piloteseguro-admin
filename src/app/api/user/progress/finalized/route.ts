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

  const finalizedTopics = await prisma.progress.count({
    where: {
      userId: user.id,
      finished: true
    }
  })
  return NextResponse.json(
    {
      finalizedTopics: finalizedTopics
    },
    { status: 200 }
  )
}

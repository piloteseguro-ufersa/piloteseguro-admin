import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth/next'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json(
      {
        message: 'Usuário não autenticado!'
      },
      { status: 401 }
    )
  }
  const { id } = params

  const teste = await prisma.question.findMany({
    where: {
      moduleId: id
    }
  })

  if (teste && teste.length > 0)
    return NextResponse.json(
      {
        questions: true
      },
      { status: 200 }
    )
  else
    return NextResponse.json(
      {
        questions: false
      },
      { status: 200 }
    )
}

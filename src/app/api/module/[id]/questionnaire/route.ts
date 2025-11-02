import { authOptions } from '@/lib/auth'
import { getModuleQuestionnaire } from '@/services/server/questionnaire'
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

  const {user} = session

  const questions = await getModuleQuestionnaire(id, user.id )
  if (questions && questions.length > 0) return NextResponse.json(questions)
  else
    return NextResponse.json(
      {
        finalized: true
      },
      { status: 200 }
    )
}

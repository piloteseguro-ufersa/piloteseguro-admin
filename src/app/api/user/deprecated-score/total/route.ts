import { authOptions } from '@/lib/auth'
import { getTotalScore } from '@/services/server/questionnaire'
import { getServerSession } from 'next-auth'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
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
  const totalUserScore = await getTotalScore(user.id)
  return NextResponse.json({totalUserScore, message:'!!!Score Deprecated!!!'}, { status: 200 })
}

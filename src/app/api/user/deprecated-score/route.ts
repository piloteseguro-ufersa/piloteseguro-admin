import { authOptions } from '@/lib/auth'
import { addScores, getScores } from '@/services/server/questionnaire'
import { isUserFinalizedCourse } from '@/services/server/usuarios'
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

  const scores = await request.json()

  if (!scores) {
    return NextResponse.json(
      {
        message: '!!!Score Deprecated!!! É necessário passar o campo: scores (array de scores)'
      },
      { status: 400 }
    )
  }

  console.log(scores);

  const scoresWithUser = scores.map((score: any) => {
    return {
      userId: user.id,
      questionId: score.questionId,
      score: score.score
    }
  })

  await addScores(scoresWithUser)

  const finalizedCourse = await isUserFinalizedCourse(user.id);

  return NextResponse.json(
    {
      msg: '!!!Score Deprecated!!! Scores salvos com sucesso!',
      finalizedCourse: finalizedCourse,
    },
    { status: 200 }
  )
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const moduleId = <string>searchParams.get('moduleId')
  const session = await getServerSession(authOptions)

  if (!moduleId) {
    return NextResponse.json(
      {
        message:
          '!!!Score Deprecated!!! O moduleId é obrigatório na url ex GET /api/user/score?moduleId=xxx!'
      },
      { status: 400 }
    )
  }

  if (!session) {
    return NextResponse.json(
      {
        message: 'Usuário não autenticado!'
      },
      { status: 401 }
    )
  }
  const { user } = session
  const scores = await getScores(user.id, moduleId)
  return NextResponse.json(scores, { status: 200 })
}

import { authOptions } from '@/lib/auth'
import { getUserAccuracy } from '@/services/server/questionnaire'
import { createUserScore, getScoreTypeByName } from '@/services/server/score'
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

  if (!('moduleId' in data)) {
    return new Response(JSON.stringify({ error: 'moduleId é obrigatório' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  const accuracy = await getUserAccuracy(user.id, data.moduleId)

  let result

  if (parseFloat(accuracy) < 70) {
    result = 'Não obteve porcentagem de acertos para ter pontuação'
  }
  if (parseFloat(accuracy) >= 70 && parseFloat(accuracy) < 85) {
    const scoreType = await getScoreTypeByName('COMPLETAR_TESTE_70')
    if (scoreType)
      result = await createUserScore({
        userId: user.id,
        scoreTypeId: scoreType.id
      })
  }
  if (parseFloat(accuracy) >= 85 && parseFloat(accuracy) < 100) {
    const scoreType = await getScoreTypeByName('COMPLETAR_TESTE_85')
    if (scoreType)
      result = await createUserScore({
        userId: user.id,
        scoreTypeId: scoreType.id
      })
  }
  if (parseFloat(accuracy) == 100) {
    const scoreType = await getScoreTypeByName('COMPLETAR_TESTE_100')
    if (scoreType)
      result = await createUserScore({
        userId: user.id,
        scoreTypeId: scoreType.id
      })
  }

  const scoreTypeCompletePhase = await getScoreTypeByName('COMPLETAR_FASE')
  if (scoreTypeCompletePhase)
    result = await createUserScore({
      userId: user.id,
      scoreTypeId: scoreTypeCompletePhase.id
    })

  return NextResponse.json({ result })
}

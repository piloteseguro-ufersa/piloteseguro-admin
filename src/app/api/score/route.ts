import { getScoresByCityAndState } from '@/services/server/score'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const cityId = <string>searchParams.get('cityId')
  const stateId = <string>searchParams.get('stateId')

  if (!stateId && !cityId)
    return NextResponse.json(
      {
        message: 'É necessário informar a cidade ou estado'
      },
      { status: 400 }
    )

  let scores
  scores = await getScoresByCityAndState(stateId, cityId)

  return NextResponse.json(scores)
}

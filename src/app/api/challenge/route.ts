import { authOptions } from '@/lib/auth'
import { getChallengesByDate } from '@/services/server/challenge'
import { getServerSession } from 'next-auth/next'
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

  const { searchParams } = new URL(request.url);
  const searchDate = searchParams.get("searchDate");

  if (!searchDate) {
    return NextResponse.json(
      { error: "searchDate (data da busca) é obrigatório" },
      { status: 400 }
    );
  }

  const challenges = await getChallengesByDate(searchDate)

  return NextResponse.json(challenges);
}
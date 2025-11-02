import { authOptions } from '@/lib/auth'
import { getSeasonAwardByUser } from '@/services/server/seasonAward'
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

  const {user} = session

  const seasonAward = await getSeasonAwardByUser(user.id)

  return NextResponse.json(seasonAward);
}
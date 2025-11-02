import { authOptions } from '@/lib/auth'
import { getActiveCourse } from '@/services/server/course'
import { getActiveSeasonByCourse } from '@/services/server/season'
import { getSeasonAwardByUserSeason } from '@/services/server/seasonAward'
import { getServerSession } from 'next-auth/next'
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
  const activeCourse = await getActiveCourse();
  const activeSeason = await getActiveSeasonByCourse(activeCourse ? activeCourse.id : '');
  const seasonAward = await getSeasonAwardByUserSeason(user.id, activeSeason ? activeSeason.id : '')

  return NextResponse.json(seasonAward)
}
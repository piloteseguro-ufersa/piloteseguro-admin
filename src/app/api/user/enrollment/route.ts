import { authOptions } from '@/lib/auth'
import { enrolUser } from '@/services/server/usuarios'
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

  const data = await request.json()

  const { cityId } = data

  if (!cityId) {
    return NextResponse.json(
      {
        message: 'The cityId (string) field is required!'
      },
      { status: 400 }
    )
  }

  //trying to generate new enrollment
  const res = await enrolUser(user.id, cityId)

  return NextResponse.json({ res })
}

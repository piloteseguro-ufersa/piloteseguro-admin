import { authOptions } from '@/lib/auth'
import { getUserById } from '@/services/server/usuarios'
import { getLastMessageValidationLog } from '@/services/server/validationLog'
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

  const userData = await getUserById(user.id)

  let response

  if (userData) {
    if (userData && userData.status == 'HOMOLOGATION_REPROVED') {
      const lastMessage = await getLastMessageValidationLog(user.id)
      response = {
        status: userData.status,
        message: lastMessage[0].message
      }
    } else response = userData.status
  }

  return NextResponse.json(response)
}

import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { updateUserPerson } from '@/services/server/pessoas'
import { registerUser } from '@/services/server/usuarios'
import { getServerSession } from 'next-auth/next'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const data = await request.json()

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

  /*
  if (!data.deviceId) {
    return NextResponse.json(
      {
        message: 'The deviceId (string) field is required!'
      },
      { status: 400 }
    )
  }
*/

  if (!data.cityId) {
    return NextResponse.json(
      {
        message: 'The cityId (string) field is required!'
      },
      { status: 400 }
    )
  }

  if (!data.stateId) {
    return NextResponse.json(
      {
        message: 'The stateId (string) field is required!'
      },
      { status: 400 }
    )
  }

  /*
  const userByDeviceId = await getUserByDeviceId(data.deviceId)

  if (userByDeviceId) {
    return NextResponse.json(
      {
        message: 'Is not possible register two users with same deviceId'
      },
      { status: 409 }
    )
  }
*/

  const newUser = await registerUser(data)

  return NextResponse.json({ user: newUser })
}

export async function PUT(request: Request) {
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
  const {
    name,
    cpf,
    telephone,
    cnh,
    birthDate,
    gender,
    zipCode,
    street,
    addressNumber,
    addressComplement,
    district,
    cityId,
    stateId,
    accident
  } = await request.json()
  const response = await updateUserPerson(user.personId, {
    name,
    cpf,
    telephone,
    cnh,
    birthDate,
    gender,
    zipCode,
    street,
    addressNumber,
    addressComplement,
    district,
    cityId,
    stateId,
    accident
  })

  return NextResponse.json(response)
}

export async function DELETE() {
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
  await prisma.user.delete({
    where: {
      id: user.id
    }
  })
  return NextResponse.json({
    success: true
  })
}

import { generateCode, getUserByEmail } from '@/services/server/usuarios'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const data = await request.json()

  if (!data.email) {
    return NextResponse.json(
      {
        message: 'The email (string) field is required!'
      },
      { status: 400 }
    )
  }

  const user = await getUserByEmail(data.email)

  if (!user) {
    return NextResponse.json(
      {
        message: 'This email does not exists!'
      },
      { status: 400 }
    )
  }

  const code = await generateCode(user.id)

  return NextResponse.json({
    message: 'O email com o código foi enviado para o email'
  })
}

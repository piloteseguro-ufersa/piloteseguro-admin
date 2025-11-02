import { verifyCodeAndUpdatePassword } from '@/services/server/usuarios'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const data = await request.json()

  const { email, code, newPassword } = data

  if (!email) {
    return NextResponse.json(
      {
        message: 'The email (string) field is required!'
      },
      { status: 400 }
    )
  }

  if (!code) {
    return NextResponse.json(
      {
        message: 'The code (string) field is required!'
      },
      { status: 400 }
    )
  }

  if (!newPassword) {
    return NextResponse.json(
      {
        message: 'The newPassword (string) field is required!'
      },
      { status: 400 }
    )
  }

  const result = await verifyCodeAndUpdatePassword(code, email, newPassword)

  if (result.error) {
    return NextResponse.json(
      {
        message: result.error.message
      },
      { status: 400 }
    )
  }

  return NextResponse.json({ success: true })
}

import Mail from '@/services/server/mail'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const data = await request.json()

  const { to, subject, message } = data

  Mail.to = to
  Mail.subject = subject
  Mail.message = message

  Mail.sendMail()

  return NextResponse.json({ message: 'Email enviado com sucesso!' })
}

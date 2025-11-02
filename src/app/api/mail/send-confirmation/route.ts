import ConfirmationEmail from '../../../../../emails/user-confirmation'
import { generateToken } from '@/lib/jwt'
import { prisma } from '@/lib/prisma'
import Mail from '@/services/server/mail'
import { getUserByEmail } from '@/services/server/usuarios'
import { render } from '@react-email/render'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const data = await request.json()

  const user = await getUserByEmail(data.email)

  if (user) {
    //revoke all tokens
    await prisma.token.updateMany({
      where: {
        userId: user.id
      },
      data: {
        revoked: true
      }
    })

    const generatedToken = generateToken(user.id)
    await prisma.token.create({
      data: {
        userId: user.id,
        token: generatedToken,
        revoked: false
      }
    })

    const emailHtml = render(
      ConfirmationEmail({ name: user.person.name, token: generatedToken })
    )

    //Send Mail to user
    Mail.to = user.email
    Mail.subject = '[PILOTE SEGURO] Ative sua conta'
    Mail.message = emailHtml
    Mail.sendMail()

    return NextResponse.json(
      {
        message: 'Novo Email de verificação enviado com sucesso!'
      },
      { status: 200 }
    )
  } else {
    return NextResponse.json(
      {
        message: 'Usuário não encontrado!'
      },
      { status: 404 }
    )
  }
}

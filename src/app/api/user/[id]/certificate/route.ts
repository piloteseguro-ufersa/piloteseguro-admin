import { generateCertificate } from '@/services/server/certificate'
import { getUserById } from '@/services/server/usuarios'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params
  //generate user certificate...

  const user = await getUserById(id)

  if (user) await generateCertificate(id)
  else
    return NextResponse.json(
      {
        message: 'Usuário não encontrado!'
      },
      { status: 404 }
    )

  return NextResponse.json({
    message: 'Certificado enviado por email!'
  })
}

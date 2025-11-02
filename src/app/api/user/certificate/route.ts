import { authOptions } from '@/lib/auth'
import { getCertificate, sendCertificate } from '@/services/server/certificate'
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
  const data = await request.json()

  if (!('cpf' in data)) {
    return new Response(JSON.stringify({ error: 'cpf é obrigatório' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }
  //generate user certificate...
  await sendCertificate(user.id, data.cpf)

  return NextResponse.json({
    message: 'Certificado enviado por email!'
  })
}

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

  //generate user certificate...
  const certificate = await getCertificate(user.id)

  return NextResponse.json(certificate)
}

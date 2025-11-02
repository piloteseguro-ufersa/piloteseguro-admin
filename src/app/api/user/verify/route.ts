import { verifyToken } from '@/lib/jwt'
import { getUserTokenUnRevoked } from '@/services/server/userToken'
import { activateUser } from '@/services/server/usuarios'
import { NextResponse } from 'next/server'
import Confirmation from './confirmation-template'
import { render } from '@react-email/render'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const token = <string>searchParams.get('token')

  let decodedToken
  if (token) decodedToken = verifyToken(token)

  let response = ''

  if (decodedToken.userId) {
    const userToken = await getUserTokenUnRevoked(token, decodedToken.userId)
    if (userToken) {
      await activateUser(decodedToken.userId)
    }
  } else {
    response = render(
      Confirmation({
        confirmated: false,
        message: 'O token é inválido ou está expirado'
      })
    )
    return new NextResponse(response, {
      status: 401,
      headers: { 'content-type': 'text/html; charset=utf-8' }
    })
  }
  response = render(Confirmation({ confirmated: true, message: '' }))
  return new NextResponse(response, {
    status: 200,
    headers: { 'content-type': 'text/html; charset=utf-8' }
  })
}

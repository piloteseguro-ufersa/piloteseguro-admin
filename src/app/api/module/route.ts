import { addModule } from '@/services/server/module'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()
  const response = await addModule(body)

  return NextResponse.json({
    response
  })
}

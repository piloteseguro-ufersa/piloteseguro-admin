import { addContent } from '@/services/server/content'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()
  const response = await addContent(body)

  return NextResponse.json({
    response
  })
}

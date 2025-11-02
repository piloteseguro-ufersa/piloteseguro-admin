import { getStates } from '@/services/server/location'
import { NextResponse } from 'next/server'

export async function GET() {
  const states = await getStates()

  return NextResponse.json(states)
}

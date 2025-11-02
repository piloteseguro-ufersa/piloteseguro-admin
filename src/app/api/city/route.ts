import { getCitiesByState } from '@/services/server/location'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const stateId = <string>searchParams.get('uf')
  if (!stateId)
    return NextResponse.json({
      msg: 'É necessário passar o parâmetro stateId na url'
    })
  const cities = await getCitiesByState(stateId)

  return NextResponse.json(cities)
}

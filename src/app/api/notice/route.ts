import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const notice = await prisma.notice.findFirst({
    where: {
      active: true
    }
  })

  return NextResponse.json(notice)
}

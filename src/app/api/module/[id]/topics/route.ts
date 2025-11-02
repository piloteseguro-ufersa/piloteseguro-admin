import { getTopicsByModule } from '@/services/server/topic'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params

  const topics = await getTopicsByModule(id)
  if (topics && topics.length > 0)
    return NextResponse.json({
      topics
    })
  else
    return NextResponse.json(
      {
        message: 'Nenhum tópico encontrado nesse módulo'
      },
      { status: 404 }
    )
}

import { getContentsByTopic } from '@/services/server/content'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params

  const contents = await getContentsByTopic(id)
  if (contents && contents.length > 0)
    return NextResponse.json({
      contents
    })
  else
    return NextResponse.json(
      {
        message: 'Nenhum Conteúdo encontrado nesse tópico'
      },
      { status: 404 }
    )
}

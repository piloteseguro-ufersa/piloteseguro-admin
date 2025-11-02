import { deleteTopic, getTopic, updateTopic } from '@/services/server/topic'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params

  if (id) {
    const topic = await getTopic(id)
    if (topic)
      return NextResponse.json({
        topic
      })
    else
      return NextResponse.json(
        {
          message: 'Tópico não encontrado'
        },
        { status: 404 }
      )
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params
  const topic = await getTopic(id)

  if (topic) {
    const body = await request.json()
    body.id = topic.id
    const response = await updateTopic(body)
    return NextResponse.json({
      response
    })
  } else {
    return NextResponse.json(
      {
        message: 'Tópico não encontrado'
      },
      { status: 404 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params
  const topic = await getTopic(id)

  if (topic) {
    const response = await deleteTopic(topic.id)
    return NextResponse.json({
      response
    })
  } else {
    return NextResponse.json(
      {
        message: 'Tópico não encontrado'
      },
      { status: 404 }
    )
  }
}

import {
  deleteContent,
  getContent,
  updateContent
} from '@/services/server/content'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params

  if (id) {
    const content = await getContent(id)
    if (content)
      return NextResponse.json({
        content
      })
    else
      return NextResponse.json(
        {
          message: 'Conteúdo não encontrado'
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
  const content = await getContent(id)

  if (content) {
    const body = await request.json()
    body.id = content.id
    const response = await updateContent(body)
    return NextResponse.json({
      response
    })
  } else {
    return NextResponse.json(
      {
        message: 'Conteúdo não encontrado'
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
  const content = await getContent(id)

  if (content) {
    const response = await deleteContent(content.id)
    return NextResponse.json({
      response
    })
  } else {
    return NextResponse.json(
      {
        message: 'Conteúdo não encontrado'
      },
      { status: 404 }
    )
  }
}

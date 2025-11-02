import { deleteModule, getModule, updateModule } from '@/services/server/module'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params

  if (id) {
    const moduleData = await getModule(id)
    if (moduleData)
      return NextResponse.json({
        module: moduleData
      })
    else
      return NextResponse.json(
        {
          message: 'Módulo não encontrado'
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
  const moduleData = await getModule(id)

  if (moduleData) {
    const body = await request.json()
    body.id = moduleData.id
    const response = await updateModule(body)
    return NextResponse.json({
      response
    })
  } else {
    return NextResponse.json(
      {
        message: 'Módulo não encontrado'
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
  const moduleData = await getModule(id)

  if (moduleData) {
    const response = await deleteModule(moduleData.id)
    return NextResponse.json({
      response
    })
  } else {
    return NextResponse.json(
      {
        message: 'Módulo não encontrado'
      },
      { status: 404 }
    )
  }
}

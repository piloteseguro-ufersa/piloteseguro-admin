import { deleteCourse, getCourse, updateCourse } from '@/services/server/course'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params

  if (id) {
    const course = await getCourse(id)
    if (course)
      return NextResponse.json({
        course
      })
    else
      return NextResponse.json(
        {
          message: 'Curso não encontrado'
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
  const course = await getCourse(id)

  if (course) {
    const body = await request.json()
    body.id = course.id
    const response = await updateCourse(body)
    return NextResponse.json({
      response
    })
  } else {
    return NextResponse.json(
      {
        message: 'Curso não encontrado'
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
  const course = await getCourse(id)

  if (course) {
    const response = await deleteCourse(course.id)
    return NextResponse.json({
      response
    })
  } else {
    return NextResponse.json(
      {
        message: 'Curso não encontrado'
      },
      { status: 404 }
    )
  }
}

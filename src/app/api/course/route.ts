import {
  addCourse,
  getActiveCourse,
  getCourses
} from '@/services/server/course'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const active = <string>searchParams.get('active')

  const courses = active ? await getActiveCourse() : await getCourses()

  return NextResponse.json({
    courses
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  body.startDate = new Date(body.startDate)
  body.endDate = new Date(body.endDate)
  const response = await addCourse(body)

  return NextResponse.json({
    response
  })
}

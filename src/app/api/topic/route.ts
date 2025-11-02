import { getActiveCourse } from '@/services/server/course'
import {
  addTopic,
  getAllTopics,
  getTopicsByCourse
} from '@/services/server/topic'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()
  const response = await addTopic(body)

  return NextResponse.json({
    response
  })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const courseId = <string>searchParams.get('courseId')

  const courseActive = await getActiveCourse()
  let topics
  if (courseId || courseActive)
    topics = await getTopicsByCourse(courseActive ? courseActive.id : courseId)
  else topics = await getAllTopics()

  return NextResponse.json(topics)
}

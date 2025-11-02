import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { S3_BUCKET_NAME, s3 } from '@/lib/s3'
import { PutObjectCommand, PutObjectCommandInput } from '@aws-sdk/client-s3'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

interface RequestContext {
  params: {
    id: string
  }
}

export async function POST(request: NextRequest, ctx: RequestContext) {
  const session = await getServerSession(authOptions)

  const data = await request.formData()
  const file: File | null = data.get('cnh_image') as unknown as File

  if (!file) {
    return NextResponse.json({ success: false })
  }

  const filename = `cnh-images/${ctx.params.id}.${
    file.name.split('.')[file.name.split('.').length - 1]
  }`

  const input = {
    Bucket: S3_BUCKET_NAME,
    Key: filename,
    Body: await file.arrayBuffer(),
    ContentLength: file.length,
    ACL: 'public-read'
  } as PutObjectCommandInput

  await s3.send(new PutObjectCommand(input))

  // const object = await s3.send(
  //   new GetObjectCommand({
  //     Bucket: 'piloteseguro',
  //     Key: filename
  //   })
  // )

  const url = `https://piloteseguro-prod.s3.amazonaws.com/${filename}`

  const result = await prisma.user.update({
    where: {
      id: ctx.params.id
    },
    data: {
      person: {
        update: {
          cnhUrl: url
        }
      }
    }
  })

  return NextResponse.json({
    success: true,
    url
  })
}

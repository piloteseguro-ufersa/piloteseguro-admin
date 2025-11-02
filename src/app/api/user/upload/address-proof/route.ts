import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { S3_BUCKET_NAME, s3 } from '@/lib/s3'
import { PutObjectCommand, PutObjectCommandInput } from '@aws-sdk/client-s3'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json(
      {
        message: 'Usuário não autenticado!'
      },
      { status: 401 }
    )
  }
  const { user } = session

  const data = await request.formData()
  const file: File | null = data.get('address_proof') as unknown as File

  if (!file) {
    return NextResponse.json(
      {
        message:
          'É necessário enviar o arquivo especificando o campo address_proof'
      },
      { status: 400 }
    )
  }

  const filename = `address_proofs/${user.id}.${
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

  const url = `https://piloteseguro-prod.s3.amazonaws.com/${filename}`

  await prisma.user.update({
    where: {
      id: user.id
    },
    data: {
      person: {
        update: {
          addressProofUrl: url
        }
      }
    }
  })

  return NextResponse.json({
    success: true,
    url
  })
}

'use server'

import { S3_BUCKET_NAME, s3 } from '@/lib/s3'
import { PutObjectCommand, PutObjectCommandInput } from '@aws-sdk/client-s3'

type Image = {
  name: string
  size: number
  type: string
  lastModified: number
  lastModifiedData: any
  data: string
}

export async function sendImageToS3(path: string, fileJSON: string) {
  'use server'

  const file = JSON.parse(fileJSON) as Image

  const filename = `${path}/${file.name}`

  const body = Buffer.from(
    file.data.replace(/^data:image\/\w+;base64,/, ''),
    'base64'
  )

  const input = {
    Bucket: S3_BUCKET_NAME,
    Key: filename,
    Body: body,
    ContentLength: file.size,
    ACL: 'public-read'
  } as PutObjectCommandInput

  await s3.send(new PutObjectCommand(input))

  return `https://${S3_BUCKET_NAME}.s3.amazonaws.com/${filename}`
}

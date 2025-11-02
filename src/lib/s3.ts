import { S3Client, S3ClientConfigType } from '@aws-sdk/client-s3'

export const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME

export const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ''
  }
} as S3ClientConfigType)

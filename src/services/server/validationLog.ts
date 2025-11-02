'use server'

import { prisma } from '@/lib/prisma'

export async function getMessagesValidationLog(userId: string) {
  return await prisma.validationLog.findMany({
    where: {
      userId
    },
    orderBy: {
      createdAt: 'desc'
    },
    include: { validator: true, user: true }
  })
}

export async function getLastMessageValidationLog(userId: string) {
  return await prisma.validationLog.findMany({
    where: {
      userId
    },
    orderBy: {
      createdAt: 'desc'
    },
    take: 1,
    include: { validator: true, user: true }
  })
}

export async function addValidationLog(
  userId: string,
  validatorId: string,
  message: string
) {
  return await prisma.validationLog.create({
    data: {
      userId,
      validatorId,
      message
    }
  })
}

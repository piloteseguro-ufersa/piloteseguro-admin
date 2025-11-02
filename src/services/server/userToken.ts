import { prisma } from '@/lib/prisma'

export async function getUserTokenUnRevoked(token: string, userId: string) {
  return await prisma.token.findFirst({
    where: {
      token,
      userId,
      revoked: false
    }
  })
}

import { PrismaClient } from '@prisma/client'
import * as nanoid from 'nanoid'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['error']
  })

prisma.$extends({
  query: {
    $allModels: {
      async create({ args, query }) {
        args.data = {
          ...args.data,
          id: nanoid.nanoid()
        }

        return query(args)
      }
    }
  }
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

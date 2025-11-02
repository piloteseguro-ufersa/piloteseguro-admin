'use server'

import { prisma } from '@/lib/prisma'

export async function getRolesOptions(search: string = '', id?: string) {
  const options = await prisma.role
    .findMany({
      where: {
        name: { contains: search, mode: 'insensitive' }
      },
      orderBy: { name: 'asc' },
      take: 10
    })
    .then((papeis) =>
      papeis.map((item) => ({ value: item.id, label: item.name }))
    )

  if (id) {
    const actual = await prisma.role
      .findMany({
        where: {
          id: id
        },
        orderBy: { name: 'asc' },
        take: 10
      })
      .then((papeis) =>
        papeis.map((item) => ({ value: item.id, label: item.name }))
      )
    options.push(actual[0])
  }

  return options
}

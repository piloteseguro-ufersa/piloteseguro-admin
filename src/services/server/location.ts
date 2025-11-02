'use server'

import { prisma } from '@/lib/prisma'

export async function getStates() {
  return prisma.state.findMany({
    orderBy: {
      name: 'asc'
    }
  })
}

export async function getStatesOptions(search = '', id: string) {
  const options = await prisma.state
    .findMany({
      orderBy: { name: 'asc' },
      where: {
        name: { contains: search, mode: 'insensitive' }
      },
      take: 10
    })
    .then((option) =>
      option.map((item) => ({ value: item.id, label: item.name }))
    )

  if (id) {
    const actual = await prisma.state
      .findMany({
        where: {
          id: id
        },
        orderBy: { name: 'asc' },
        take: 10
      })
      .then((states) =>
        states.map((item) => ({ value: item.id, label: item.name }))
      )

    options.push(actual[0])
  }

  return options
}

export async function getCitiesByState(id: string) {
  const state = await prisma.state.findFirst({
    where: {
      id
    }
  })
  if (state)
    return prisma.city.findMany({
      where: {
        stateId: state.id
      },
      orderBy: {
        name: 'asc'
      }
    })
}

export async function getCitiesOptions(
  search = '',
  id: string,
  dependsOn: string = ''
) {
  let options

  if (!!dependsOn) {
    options = await prisma.city
      .findMany({
        orderBy: { name: 'asc' },
        where: {
          AND: [
            {
              name: { contains: search, mode: 'insensitive' }
            },
            {
              stateId: dependsOn
            }
          ]
        },
        take: 10
      })
      .then((option) =>
        option.map((item) => ({ value: item.id, label: item.name }))
      )
  } else {
    options = await prisma.city
      .findMany({
        orderBy: { name: 'asc' },
        where: {
          AND: [
            {
              name: { contains: search, mode: 'insensitive' }
            }
          ]
        },
        take: 10
      })
      .then((option) =>
        option.map((item) => ({ value: item.id, label: item.name }))
      )
  }

  if (id) {
    const actual = await prisma.city
      .findMany({
        where: {
          id: id
        },
        orderBy: { name: 'asc' },
        take: 10
      })
      .then((cities) =>
        cities.map((item) => ({ value: item.id, label: item.name }))
      )

    options.push(actual[0])
  }

  return options
}

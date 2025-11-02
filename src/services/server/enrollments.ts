'use server'

import { prisma } from '@/lib/prisma'
import { getEndOfDay, getStartOfDay } from './usuarios'

export async function getEnrollments() {
  return prisma.enrollment.findMany({
    include: {
      user: {
        include: {
          person: {
            include: {
              city: true
            }
          }
        }
      },
      city: true
    },
    orderBy: {
      createdAt: 'asc'
    }
  })
}

export async function countEnrollments(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  const amountTopicByCourse = await prisma.topic.count({
    where: {
      module: {
        course: {
          active: true
        }
      }
    }
  })

  const usersFinishedProgress = await prisma.progress.groupBy({
    by: ['userId'],
    where: {
      finished: true,
      AND: [
        {
          user: {
            person: {
              AND: [
                {
                  OR: [
                    { stateId: state },
                    {
                      city: {
                        stateId: state
                      }
                    }
                  ]
                },
                {
                  cityId: city,
                  gender: gender
                }
              ]
            }
          }
        }
      ]
    },
    _count: {
      userId: true
    },
    having: {
      userId: {
        _count: {
          equals: amountTopicByCourse
        }
      }
    }
  })

  if (start && end) {
    const userIds = usersFinishedProgress.map((item) => item.userId)
    const result = await prisma.progress.groupBy({
      by: ['userId'],
      where: {
        userId: { in: userIds },
        startedAt: { gte: await getStartOfDay(start) },
        endedAt: { lte: await getEndOfDay(end) }
      },
      _max: {
        endedAt: true
      }
    })
    return result.length
  }

  return usersFinishedProgress.length
}

export async function getUsersFinishedProgress(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  const amountTopicByCourse = await prisma.topic.count({
    where: {
      module: {
        course: {
          active: true
        }
      }
    }
  })

  if (amountTopicByCourse === 0) {
    return [] // No topics in the active course, so no users could have finished.
  }
  const usersFinishedProgress = await prisma.progress.groupBy({
    by: ['userId'],
    where: {
      finished: true,
      AND: [
        {
          user: {
            person: {
              AND: [
                {
                  OR: [
                    { stateId: state },
                    {
                      city: {
                        stateId: state
                      }
                    }
                  ]
                },
                {
                  cityId: city,
                  gender: gender
                }
              ]
            }
          }
        }
      ]
    },
    _count: {
      userId: true
    },
    having: {
      userId: {
        _count: {
          equals: amountTopicByCourse
        }
      }
    }
  })

  let userIds = usersFinishedProgress.map((u) => u.userId)

  if (userIds.length === 0) {
    return [] // No users found who completed all topics
  }

  if (start && end) {
    const result = await prisma.progress.groupBy({
      by: ['userId'],
      where: {
        userId: { in: userIds },
        startedAt: { gte: await getStartOfDay(start) },
        endedAt: { lte: await getEndOfDay(end) }
      },
      _max: {
        endedAt: true
      }
    })

    userIds = result.map((item) => item.userId)
  }

  const users = await prisma.user.findMany({
    where: {
      id: {
        in: userIds
      }
    },
    select: {
      email: true,
      person: {
        select: {
          name: true,
          city: {
            select: {
              name: true
            }
          },
          state: {
            select: {
              name: true
            }
          }
        }
      }
    }
  })
  return users.map((user) => ({
    state: user.person?.city?.name ?? null,
    city: user.person?.state?.name ?? null,
    email: user.email,
    name: user.person?.name ?? null
  }))
}

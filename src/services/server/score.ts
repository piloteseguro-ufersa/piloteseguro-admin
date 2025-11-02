'use server'

import { prisma } from '@/lib/prisma'

//ScoreType Session
export async function createScoreType(data: {
  name: string
  score: number
  createdById: string
}) {
  return prisma.scoreType.create({
    data
  })
}

export async function getAllScoreTypes() {
  return prisma.scoreType.findMany({
    select: {
      id: true,
      name: true,
      score: true
    }
  })
}

export async function getScoreTypeById(id: number) {
  return prisma.scoreType.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      score: true,
      createdAt: true,
      createdBy: {
        select: {
          person: {
            select: {
              name: true
            }
          }
        }
      },
      updatedAt: true,
      updatedBy: {
        select: {
          person: {
            select: {
              name: true
            }
          }
        }
      }
    }
  })
}

export async function updateScoreType(
  id: number,
  data: { name: string; score: number; updatedById: string }
) {
  return prisma.scoreType.update({
    where: { id },
    data
  })
}

//--

//Score Session
export async function createUserScore(data: {
  userId: string
  scoreTypeId: number
  topicId?: string
}) {
  return prisma.userScore.create({
    data
  })
}

export async function getAllScoresByUserId(userId: string) {
  const userScores = await prisma.userScore.findMany({
    where: { userId },
    select: {
      id: true,
      scoreType: {
        select: {
          id: true,
          name: true,
          score: true
        }
      },
      createdAt: true
    }
  })

  return userScores
}

export async function getScoresByUserIdBySeason(
  userId: string,
  seasonId: string
) {
  const season = await prisma.season.findUnique({
    where: {
      id: seasonId
    }
  })

  const userScores = await prisma.userScore.findMany({
    where: {
      userId,
      createdAt: {
        gte: season?.startDate,
        lte: season?.endDate
      }
    },
    select: {
      id: true,
      scoreType: {
        select: {
          id: true,
          name: true,
          score: true
        }
      },
      createdAt: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  return userScores
}
//--

export async function getScoreTypeByName(name: string) {
  return prisma.scoreType.findFirst({
    where: {
      name
    }
  })
}

export async function isUserScore(
  scoreType: number,
  topicId?: string,
  moduleId?: string,
  userId?: string
) {
  return prisma.userScore.findFirst({
    where: {
      scoreType: {
        id: scoreType
      },
      topicId,
      moduleId,
      userId
    }
  })
}

export async function getScoresByCityAndState(
  stateId: string | null,
  cityId: string | null
) {
  const users = await prisma.user.findMany({
    where: {
      ...(cityId && cityId !== 'null'
        ? {
            person: {
              cityId: cityId
            }
          }
        : {}),
      ...(stateId && stateId !== 'null'
        ? {
            person: {
              city: {
                stateId: stateId
              }
            }
          }
        : {}),
      role: {
        code: 'user'
      }
    },
    select: {
      id: true,
      person: {
        select: {
          name: true
        }
      },
      userScores: {
        select: {
          scoreType: {
            select: {
              score: true
            }
          }
        }
      }
    }
  })

  if (users) {
    const userScores = users.map((user: any) => {
      const totalScore = user.userScores.reduce(
        (sum: any, score: any) => sum + (score.scoreType?.score || 0),
        0
      )
      return {
        id: user.id,
        userName: user.person?.name,
        totalScore
      }
    })

    const orderUserScores = userScores.sort(
      (a: any, b: any) => b.totalScore - a.totalScore
    )
    return orderUserScores.splice(0, 100)
  }

  return []
}

export async function getScoresByCityAndStatePosition(
  stateId: string | null,
  cityId: string | null
) {
  const users = await prisma.user.findMany({
    where: {
      ...(cityId && cityId !== 'null'
        ? {
            person: {
              cityId: cityId
            }
          }
        : {}),
      ...(stateId && stateId !== 'null'
        ? {
            person: {
              city: {
                stateId: stateId
              }
            }
          }
        : {}),
      role: {
        code: 'user'
      }
    },
    select: {
      id: true,
      person: {
        select: {
          name: true
        }
      },
      userScores: {
        select: {
          scoreType: {
            select: {
              score: true
            }
          }
        }
      }
    }
  })

  if (users) {
    const userScores = users.map((user: any) => {
      const totalScore = user.userScores.reduce(
        (sum: any, score: any) => sum + (score.scoreType?.score || 0),
        0
      )
      return {
        id: user.id,
        userName: user.person?.name,
        totalScore
      }
    })

    return userScores.sort((a: any, b: any) => b.totalScore - a.totalScore)
  }

  return []
}

export async function getUserScoreByTypeModule(
  scoreType: number,
  moduleId?: string,
  userId?: string
) {
  return prisma.userScore.findMany({
    where: {
      scoreType: {
        id: scoreType
      },
      topic: {
        moduleId
      },
      userId
    }
  })
}

export async function getCityRankingByUserId(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    select: {
      person: {
        select: {
          city: {
            select: {
              id: true,
              stateId: true
            }
          }
        }
      }
    }
  })

  const usersRanking = await getScoresByCityAndStatePosition(
    null,
    user && user.person && user.person.city ? user.person.city.id : ''
  )

  const userRanking = usersRanking.findIndex((user: any) => user.id === userId)

  return userRanking + 1
}

export async function getStateRankingByUserId(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    select: {
      person: {
        select: {
          city: {
            select: {
              id: true,
              stateId: true
            }
          }
        }
      }
    }
  })

  const usersRanking = await getScoresByCityAndStatePosition(
    user && user.person && user.person.city ? user.person.city.stateId : '',
    null
  )

  const userRanking = usersRanking.findIndex((user: any) => user.id === userId)

  return userRanking + 1
}

export async function getScoresOptions() {
  const options = await prisma.scoreType
      .findMany({
        where: {
          id: {
            in: [10, 11]
          }
        },
        orderBy: { name: 'asc' },
      })
      .then((servicos) =>
          servicos.map((item) => ({ value: item.id, label: item.name.replace(/_/g, ' ') + ' - ' + item.score+'pts' }))
      )

  return options
}
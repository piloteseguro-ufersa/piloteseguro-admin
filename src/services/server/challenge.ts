'use server'

import { prisma } from '@/lib/prisma'
import { error, success } from '@/lib/utils'
import { Challenge, WeeklyChallenge } from '@prisma/client'

export async function getChallengesByDate(searchDate: string) {
  try {
    const date = new Date(searchDate) // Convertendo a string para um objeto Date
    const challenges = await prisma.challenge.findMany({
      where: {
        weeklyChallenge: {
          startAt: {
            lte: date // Menor ou igual à data passada
          },
          endAt: {
            gte: date // Maior ou igual à data passada
          }
        }
      },
      include: {
        weeklyChallenge: true // Para obter detalhes do desafio semanal, se necessário
      }
    })

    return challenges
  } catch (error) {
    console.error('Erro ao buscar desafios:', error)
    throw new Error('Erro ao buscar desafios')
  }
}

export async function addChallengeUserScore(
  userId: string,
  challengeId: string
) {
  const userScore = await prisma.userScore.findFirst({
    where: {
      userId,
      challengeId
    }
  })

  if (userScore) {
    return 'Não é possível criar dois user scores para o mesmo usuário e desafio'
  } else {
    const challenge = await prisma.challenge.findUnique({
      where: {
        id: challengeId
      }
    })
    if (challenge) {
      const userScore = await prisma.userScore.create({
        data: {
          userId,
          scoreTypeId: challenge?.scoreTypeId,
          challengeId
        }
      })

      return userScore
    }
  }
}

export async function getWeekChallengesByDate(
  startAt?: string,
  endAt?: string
) {
  try {
    const weeklyChallenges = await prisma.weeklyChallenge.findMany({
      where: {
        startAt: startAt
          ? {
              gte: new Date(startAt) // Menor ou igual à data passada
            }
          : {},
        endAt: endAt
          ? {
              lte: new Date(endAt) // Maior ou igual à data passada
            }
          : {}
      },
      include: {
        challenges: true,
        _count: {
          select: {
            challenges: true
          }
        }
      }
    })

    return weeklyChallenges
  } catch (error) {
    console.error('Erro ao buscar desafios:', error)
    throw new Error('Erro ao buscar desafios')
  }
}

export async function createWeeklyChallenge(data: any) {
  const { startAt, endAt } = data

  return await prisma.weeklyChallenge
    .create({
      data: {
        startAt,
        endAt
      }
    })
    .then((weeklyChallenge) => {
      return success(
        'Sucesso ao cadastrar!',
        `Novo Período de Temporada cadastrado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        'Erro ao cadastrar!',
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function createChallenge(data: any) {
  const { id: weeklyChallengeId, scoreTypeId, link } = data
  return await prisma.challenge
    .create({
      data: {
        weeklyChallengeId,
        scoreTypeId,
        link
      }
    })
    .then((weeklyChallenge) => {
      return success(
        'Sucesso ao cadastrar!',
        `Novo Desafio Cadastrado com Sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        'Erro ao cadastrar!',
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function getChallengesByWeekChallengeId(id: string) {
  return prisma.challenge.findMany({
    where: {
      weeklyChallengeId: id
    },
    include: {
      weeklyChallenge: true, // Para obter detalhes do desafio semanal, se necessário
      scoreType: true
    }
  })
}

export async function getWeekChallengesById(id: string) {
  const result = await prisma.weeklyChallenge.findUnique({
    where: {
      id
    },
    include: {
      challenges: {
        include: {
          scoreType: true
        }
      }
    }
  })

  if (!result) return null

  //retornarno o scoreType com o nome formatado
  return {
    ...result,
    challenges: result.challenges?.map((challenge) => ({
      ...challenge,
      scoreType: {
        ...challenge.scoreType,
        name: challenge.scoreType.name.replace(/_/g, ' ')
      }
    }))
  }
}

export async function updateWeeklyChallenge(data: WeeklyChallenge) {
  return prisma.weeklyChallenge
    .update({
      where: {
        id: data.id
      },
      data
    })
    .then((item) => {
      return success('Sucesso!', `Período do Desafio Alterado com Sucesso!`)
    })
    .catch((reason) => {
      return error(
        'Erro ao Editar!',
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function updateChallenge(data: Challenge) {
  return prisma.challenge
    .update({
      where: {
        id: data.id
      },
      data: {
        scoreTypeId: data.scoreTypeId,
        link: data.link
      }
    })
    .then((challenge) => {
      return success('Sucesso!', `Desafio Alterado com Sucesso!`)
    })
    .catch((reason) => {
      return error(
        'Erro ao Editar!',
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function getChallengeById(id: string) {
  return prisma.challenge.findUnique({
    where: {
      id
    },
    include: {
      weeklyChallenge: true,
      scoreType: true
    }
  })
}

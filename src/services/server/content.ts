'use server'

import { getTopic } from './topic'
import { prisma } from '@/lib/prisma'
import { error, success } from '@/lib/utils'
import { Content } from '@prisma/client'

export async function getContent(id: string) {
  return prisma.content.findUnique({
    where: {
      id
    }
  })
}

export async function getContentsByTopic(idTopic: string) {
  return prisma.content.findMany({
    where: {
      topic: {
        id: idTopic
      }
    },
    orderBy: {
      order: 'asc'
    }
  })
}

export async function addContent(contentData: Partial<Content>) {
  const topic = await getTopic(contentData.topicId)
  if (topic) {
    return await prisma.content
      .create({
        data: contentData as Content
      })
      .then((content) => {
        //revalidatePath('/cadastro/contents')
        return success(
          `Sucesso ao cadastrar!`,
          `Conteúdo ${content.title} cadastrado com sucesso!`
        )
      })
      .catch((reason) => {
        return error(
          `Erro ao cadastrar o conteúdo!`,
          `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
        )
      })
  } else {
    return error(
      `Erro ao cadastrar o conteúdo!`,
      `Reason: O Tópico não foi encontrado`
    )
  }
}

export async function updateContent(contentData: Partial<Content>) {
  return await prisma.content
    .update({
      data: contentData,
      where: {
        id: contentData.id
      }
    })
    .then((content) => {
      //revalidatePath('/cadastro/contents')
      return success(
        `Sucesso ao atualizar!`,
        `Conteúdo ${content.title} atualizado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar o conteúdo!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function moveUp(id: string, actualOrder: number) {
  const actual = await prisma.content.findUnique({
    where: {
      id: id
    }
  })

  if ((actual?.order || 0) < 1) return

  const upper = await prisma.content.findFirst({
    where: {
      order: {
        lt: actualOrder
      },
      topicId: actual?.topicId
    },
    orderBy: {
      order: 'desc'
    }
  })

  await prisma.content.update({
    where: {
      id: id
    },
    data: {
      order: actualOrder - 1
    }
  })

  await prisma.content.update({
    where: {
      id: upper?.id
    },
    data: {
      order: actualOrder
    }
  })
}

export async function moveDown(id: string, actualOrder: number) {
  const actual = await prisma.content.findUnique({
    where: {
      id: id
    },
    include: {
      topic: {
        select: {
          _count: {
            select: {
              contents: true
            }
          }
        }
      }
    }
  })

  if (
    actual?.topic._count.contents &&
    actual?.order === actual?.topic._count.contents - 1
  )
    return

  const lower = await prisma.content.findFirst({
    where: {
      order: {
        gt: actualOrder
      },
      topicId: actual?.topicId
    },
    orderBy: {
      order: 'asc'
    }
  })

  await prisma.content.update({
    where: {
      id: id
    },
    data: {
      order: actualOrder + 1
    }
  })

  await prisma.content.update({
    where: {
      id: lower?.id
    },
    data: {
      order: actualOrder || 0
    }
  })
}

export async function deleteContent(id: string) {
  return await prisma.content
    .delete({
      where: {
        id: id
      }
    })
    .then((data) => {
      //revalidatePath('/cadastro/contents')
      return success(
        `Sucesso ao deletar o conteúdo!`,
        `Conteúdo ${data.title} excluído com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao deletar o conteúdo!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

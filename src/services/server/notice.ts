'use server'

import { prisma } from '@/lib/prisma'
import { error, success } from '@/lib/utils'
import { Notice } from '@prisma/client'

export async function getNotice(id: string) {
  return prisma.notice.findUnique({
    include: {
      _count: {
        select: { enrollments: true }
      }
    },
    where: {
      id
    }
  })
}

export async function getNotices() {
  return prisma.notice.findMany({
    include: {
      _count: {
        select: {
          enrollments: true
        }
      }
    },
    orderBy: {
      title: 'asc'
    }
  })
}

export async function addNotice(data: Notice) {
  return await prisma.notice
    .create({
      data: data
    })
    .then((notice) => {
      return success(
        `Sucesso ao cadastrar!`,
        `Edital ${notice.id} cadastrado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar o edital!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function updateNotice(data: Notice) {
  return await prisma.notice
    .update({
      data: data,
      where: {
        id: data.id
      }
    })
    .then((data) => {
      //revalidatePath('/cadastro/datas')
      return success(
        `Sucesso ao atualizar!`,
        `Edital ${data.title} atualizado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar o edital!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function deleteNotice(id: string) {
  return await prisma.notice
    .delete({
      where: {
        id: id
      }
    })
    .then((data) => {
      //revalidatePath('/cadastro/courses')
      return success(
        `Sucesso ao deletar o curso!`,
        `Edital ${data.id} excluído com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao deletar o curso!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

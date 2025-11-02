'use server'

import { prisma } from '@/lib/prisma'
import { error, success } from '@/lib/utils'

export async function getVacancyByNotice(noticeId: string) {
  const vacancy = await prisma.vacancy.findMany({
    include: {
      city: true
    },
    where: {
      noticeId: noticeId
    }
  })

  return vacancy
}

export async function addVacancy(noticeId: string, formData: any) {
  return await prisma.vacancy
    .create({
      data: { noticeId: noticeId, ...formData }
    })
    .then((data) => {
      return success(`Sucesso ao cadastrar!`, `Vagas cadastradas com sucesso!`)
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function loadVacancy(id: string) {
  const data = await prisma.vacancy.findFirst({
    where: {
      id: id
    }
  })

  return {
    vacancy: data
  }
}

export async function editVacancy(id: string, formData: any) {
  return await prisma.vacancy
    .update({
      where: {
        id: id
      },
      data: { ...formData.vacancy }
    })
    .then((locais) => {
      return success(`Sucesso ao cadastrar!`, `Vagas atualizadas com sucesso!`)
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function deleteVacancy(id: string) {
  return await prisma.vacancy
    .delete({
      where: { id: id }
    })
    .then((data) => {
      return success(`Sucesso ao excluir!`, `Vagas excluídas com sucesso!`)
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

'use server'

import { getCourse } from './course'
import { prisma } from '@/lib/prisma'
import { error, success } from '@/lib/utils'
import { Module } from '@prisma/client'

export async function getModule(id: string) {
  return prisma.module.findUnique({
    where: {
      id
    }
  })
}

export async function getModules() {
  return prisma.module.findMany({
    include: {
      _count: {
        select: { topics: true }
      },
      course: true
    },
    orderBy: {
      order: 'asc'
    }
  })
}

export async function getModulesByCourse(idCourse: string) {
  return prisma.module.findMany({
    where: {
      course: {
        id: idCourse
      }
    },
    include: {
      _count: {
        select: { topics: true }
      }
    },
    orderBy: {
      order: 'asc'
    }
  })
}

export async function addModule(moduleData: Module) {
  const course = await getCourse(moduleData.courseId)

  if (course) {
    return await prisma.module
      .create({
        data: {
          ...moduleData,
          order: course._count.modules + 1
        }
      })
      .then((module) => {
        //revalidatePath('/cadastro/modules')
        return success(
          `Sucesso ao cadastrar!`,
          `Módulo ${module.title} cadastrado com sucesso!`
        )
      })
      .catch((reason) => {
        return error(
          `Erro ao cadastrar o módulo!`,
          `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
        )
      })
  } else {
    return error(
      `Erro ao cadastrar o módulo!`,
      `Reason: O curso não foi encontrado`
    )
  }
}

export async function updateModule(moduleData: Module) {
  return await prisma.module
    .update({
      data: moduleData,
      where: {
        id: moduleData.id
      }
    })
    .then((module) => {
      //revalidatePath('/cadastro/modules')
      return success(
        `Sucesso ao atualizar!`,
        `Módulo ${module.title} atualizado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar o módulo!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function deleteModule(id: string) {
  return await prisma.module
    .delete({
      where: {
        id: id
      }
    })
    .then((data) => {
      //revalidatePath('/cadastro/modules')
      return success(
        `Sucesso ao deletar o módulo!`,
        `Módulo ${data.title} excluído com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao deletar o módulo!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function getModulesOptions(search = '') {
  const options = await prisma.module
    .findMany({
      orderBy: { title: 'asc' },
      where: {
        title: { contains: search, mode: 'insensitive' }
      },
      take: 10
    })
    .then((servicos) =>
      servicos.map((item) => ({ value: item.id, label: item.title }))
    )

  return options
}

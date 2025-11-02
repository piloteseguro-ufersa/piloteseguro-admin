'use server'

import { prisma } from '@/lib/prisma'
import { error, success } from '@/lib/utils'
import { Course } from '@prisma/client'

export async function getCourse(id: string) {
  return prisma.course.findUnique({
    include: {
      _count: {
        select: { modules: true }
      }
    },
    where: {
      id
    }
  })
}

export async function getActiveCourse() {
  return prisma.course.findFirst({
    where: {
      active: true
    }
  })
}

export async function getCourses() {
  return prisma.course.findMany({
    select: {
      id: true,
      name: true,
      startDate: true,
      endDate: true,
      active: true,
      _count: {
        select: {
          modules: true
        }
      }
    },
    orderBy: {
      name: 'asc'
    }
  })
}

export async function getCoursesOptions(search = '') {
  const options = await prisma.course
    .findMany({
      orderBy: { name: 'asc' },
      where: {
        name: { contains: search, mode: 'insensitive' }
      },
      take: 10
    })
    .then((servicos) =>
      servicos.map((item) => ({ value: item.id, label: item.name }))
    )

  return options
}

export async function addCourse(courseData: Course) {
  await prisma.course.updateMany({
    where: {
      active: true
    },
    data: {
      active: false
    }
  })

  return await prisma.course
    .create({
      data: courseData
    })
    .then((course) => {
      //revalidatePath('/cadastro/courses')
      return success(
        `Sucesso ao cadastrar!`,
        `Curso ${course.name} cadastrado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar o curso!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function updateCourse(courseData: Course) {
  if (courseData.active) {
    await prisma.course.updateMany({
      data: {
        active: false
      }
    })
  }

  return await prisma.course
    .update({
      data: courseData,
      where: {
        id: courseData.id
      }
    })
    .then((course) => {
      //revalidatePath('/cadastro/courses')
      return success(
        `Sucesso ao atualizar!`,
        `Curso ${course.name} atualizado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar o curso!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function deleteCourse(id: string) {
  return await prisma.course
    .delete({
      where: {
        id: id
      }
    })
    .then((data) => {
      //revalidatePath('/cadastro/courses')
      return success(
        `Sucesso ao deletar o curso!`,
        `Curso ${data.name} excluído com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao deletar o curso!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

/*export async function getCourseContent() {
  return prisma.course.findFirst({
    where: {
      active: true
    },
    include: {
      modules: {
        include: {
          topics: {
            include: {
              contents: true
            }
          },
          questionnaires: {
            include: {
              questions: {
                include: {
                  choices: true
                }
              }
            }
          }
        }
      }
    }
  })
}*/
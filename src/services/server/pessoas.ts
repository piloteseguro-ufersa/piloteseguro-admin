'use server'

import { prisma } from '@/lib/prisma'
import { error, hashPass, success } from '@/lib/utils'
import { Person } from '@prisma/client'
import { revalidatePath } from 'next/cache'

export async function getPessoa(id: string) {
  return prisma.person.findUnique({
    where: {
      id
    }
  })
}

export async function getPessoaByUser(id: string) {
  return prisma.person.findFirst({
    where: {
      user: {
        id: id
      }
    },
    include: {
      user: true
    }
  })
}

export async function updatePessoaUser(formData: any) {
  return prisma
    .$transaction(async (tx) => {
      const pessoa = await tx.person.update({
        data: {
          name: formData.nome,
          cpf: formData.cpf,
          telephone: formData.telefone
        },
        where: {
          id: formData.id
        }
      })

      await tx.user.update({
        data: formData.password
          ? {
              email: formData.email,
              password: await hashPass(formData.password)
            }
          : { email: formData.email },
        where: {
          personId: formData.id
        }
      })
    })
    .then(() => {
      return success(`Sucesso ao atualizar!`)
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar os dados!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function getPessoas() {
  return prisma.person.findMany({
    orderBy: {
      name: 'asc'
    }
  })
}

export async function addPessoa(formData: Person) {
  return await prisma.person
    .create({
      data: formData
    })
    .then((pessoa) => {
      revalidatePath('/cadastro/pessoas')
      return success(
        `Sucesso ao cadastrar!`,
        `Pessoa ${pessoa.name} cadastrada com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar a pessoa!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function updatePessoa(formData: Person) {
  return await prisma.person
    .update({
      data: formData,
      where: {
        id: formData.id
      }
    })
    .then((pessoa) => {
      revalidatePath('/cadastro/pessoas')
      return success(
        `Sucesso ao atualizar!`,
        `Pessoa ${pessoa.name} atualizada com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar a pessoa!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function deletePessoa(id: string) {
  return await prisma.person
    .delete({
      where: {
        id: id
      }
    })
    .then((data) => {
      revalidatePath('/cadastro/pessoas')
      return success(
        `Sucesso ao deletar a pessoa!`,
        `Pessoa ${data.name} excluída com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao deletar a pessoa!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function getPessoasOptions(search: string = '') {
  const options = await prisma.person
    .findMany({
      where: {
        name: { contains: search, mode: 'insensitive' }
      },
      orderBy: { name: 'asc' },
      take: 10
    })
    .then((pessoas) =>
      pessoas.map((item) => ({ value: item.id, label: item.name }))
    )

  return options
}

export async function updateUserPerson(id: string, data: any) {
  return await prisma.person.update({
    data,
    where: {
      id
    }
  })
}

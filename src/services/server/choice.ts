'use server'

import { prisma } from '@/lib/prisma'
import { error, success } from '@/lib/utils'

export async function getChoicesByQuestion(questionId: string) {
  const choices = await prisma.choice.findMany({
    where: {
      questionId: questionId
    }
  })

  return choices
}

export async function loadChoice(id: string) {
  const choice = await prisma.choice.findFirst({
    where: {
      id: id
    }
  })

  console.log(choice)
  return {
    choices: choice
  }
}

export async function addChoice(questionId: string, formData: any) {
  if (formData.isCorrect === '') formData.isCorrect = false

  const choices = await prisma.choice.findMany({
    where: {
      questionId: questionId
    }
  })

  if (choices.length >= 4) {
    return error(
      `Erro ao cadastrar!`,
      `Não é possível cadastrar mais que 4 alternativas.`
    )
  }

  const wrong = await prisma.choice.findMany({
    where: {
      AND: [
        {
          questionId: questionId
        },
        {
          isCorrect: false
        }
      ]
    }
  })

  const correct = await prisma.choice.findMany({
    where: {
      AND: [
        {
          questionId: questionId
        },
        {
          isCorrect: true
        }
      ]
    }
  })

  if (
    (wrong.length === 3 && !formData.isCorrect) ||
    (correct.length > 0 && formData.isCorrect)
  ) {
    return error(
      `Erro ao cadastrar!`,
      `Uma e apenas uma alternativa precisa estar correta.`
    )
  }

  return await prisma.choice
    .create({
      data: { questionId: questionId, ...formData }
    })
    .then((locais) => {
      return success(
        `Sucesso ao cadastrar!`,
        `Alternativa cadastrada com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function editChoice(id: string, formData: any) {
  console.log(formData)
  return await prisma.choice
    .update({
      where: {
        id: id
      },
      data: { ...formData.choices }
    })
    .then((locais) => {
      return success(
        `Sucesso ao cadastrar!`,
        `Alternativa atualizada com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function deleteChoice(id: string) {
  return await prisma.choice
    .delete({
      where: { id: id }
    })
    .then((data) => {
      return success(`Sucesso ao excluir!`, `Alternativa excluída com sucesso!`)
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

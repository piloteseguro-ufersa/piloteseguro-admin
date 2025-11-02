'use server'

import { ScoreQuestion } from '@/interfaces/scoreQuestion'
import { prisma } from '@/lib/prisma'
import { error, success } from '@/lib/utils'

export async function getModuleQuestionnaire(moduleId: string, userId: string) {
  const randomQuestions: any = await prisma.$queryRaw`
  WITH answered_count AS (
    SELECT COUNT(DISTINCT q.id) AS count
    FROM "Answer" a
    JOIN "Choice" c ON a."choiceId" = c.id
    JOIN "Question" q ON c."questionId" = q.id
    WHERE a."userId" = ${userId} AND q."moduleId" = ${moduleId}
  )
  SELECT * FROM "Question"
  WHERE "moduleId" = ${moduleId}
    AND id NOT IN (
      SELECT q.id
      FROM "Answer" a
      JOIN "Choice" c ON a."choiceId" = c.id
      JOIN "Question" q ON c."questionId" = q.id
      WHERE a."userId" = ${userId}
    )
  LIMIT GREATEST(5 - (SELECT count FROM answered_count), 0)
`

  let arrayQuestions: any = []

  if (randomQuestions) {
    for await (let question of randomQuestions) {
      const randomChoices: any =
        await prisma.$queryRaw`SELECT * FROM "Choice" c where c."questionId"=${question.id} ORDER BY RANDOM() LIMIT 4`
      const correctAnswers = randomChoices.filter(
        (option: any) => option.isCorrect
      )
      const options = randomChoices.map((choice: any) => {
        return {
          id: choice.id,
          text: choice.text
        }
      })

      const questionWithChoices = {
        id: question.id,
        codigo: question.code,
        title: question.title,
        img: question.imageUrl,
        options: options,
        correctAnswer: correctAnswers[0].id
      }
      arrayQuestions.push(questionWithChoices)
    }
  }

  return arrayQuestions
}

export async function getQuestionsByModule(moduleId: string) {
  return await prisma.question.findMany({
    where: {
      moduleId: moduleId
    }
  })
}

export async function loadQuestion(id: string) {
  const question = await prisma.question.findFirst({
    where: {
      id: id
    }
  })

  return {
    questions: question
  }
}

export async function addQuestion(moduleId: string, formData: any) {
  return await prisma.question
    .create({
      data: { moduleId: moduleId, ...formData }
    })
    .then((locais) => {
      return success(
        `Sucesso ao cadastrar!`,
        `Questão ${formData.code} cadastrada com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function editQuestion(id: string, formData: any) {
  return await prisma.question
    .update({
      where: {
        id: id
      },
      data: { ...formData.questions }
    })
    .then((locais) => {
      return success(
        `Sucesso ao cadastrar!`,
        `Questão ${formData.code} atualizada com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function deleteQuestion(id: string) {
  return await prisma.question
    .delete({
      where: { id: id }
    })
    .then((data) => {
      return success(
        `Sucesso ao excluir!`,
        `Questão ${data.code} excluída com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function addScores(deprecatedScores: ScoreQuestion[]) {
  await prisma.deprecatedScore.createMany({
    data: deprecatedScores
  })
}

export async function getScores(userId: string, moduleId: string) {
  return prisma.deprecatedScore.findMany({
    where: {
      userId,
      question: {
        moduleId: moduleId
      }
    }
  })
}

export async function getTotalScore(userId: string) {
  const progress = await prisma.deprecatedScore.findMany({
    where: {
      userId
    },
    distinct: ['questionId']
  })

  if (progress.length > 0) {
    const somaDosScores = progress.reduce((accumulator, currentValue) => {
      return accumulator + currentValue.score
    }, 0)
    return somaDosScores
  } else {
    return 0
  }
}

export async function getTotalQuestions(userId: string) {
  const questions = (
    await prisma.deprecatedScore.findMany({
      where: {
        userId
      },
      distinct: ['questionId']
    })
  ).length

  return questions
}

export async function getUserAccuracy(userId:string, moduleId:string) {
  const totalAnswers = await prisma.answer.count({
    where: {
      userId: userId,
      choice:{
        question: {
          moduleId: moduleId,
        }
      }
      ,
    },
  });

  const correctAnswers = await prisma.answer.count({
    where: {
      userId: userId,
      choice:{
        isCorrect: true,
        question: {
          moduleId: moduleId,
        }
      }
    },
  });

  const accuracy = (totalAnswers > 0 ? (correctAnswers / totalAnswers) * 100 : 0).toFixed(2);

  return accuracy;
}

export async function getChoiceById(choiceId:string){
  const choice = await prisma.choice.findFirst({
    where:{
      id: choiceId
    }
  })

  return choice
}

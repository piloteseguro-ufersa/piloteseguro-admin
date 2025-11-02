'use server'

import { getModule } from './module'
import { prisma } from '@/lib/prisma'
import { error, success } from '@/lib/utils'
import { Topic, TopicStatus } from '@prisma/client'

export async function getTopic(id: string | undefined) {
  return prisma.topic.findUnique({
    include: {
      module: {
        include: {
          course: true
        }
      }
    },
    where: {
      id
    }
  })
}

export async function getTopicWithContents(id: string | undefined) {
  return prisma.topic.findUnique({
    select: {
      id: true,
      title: true,
      description: true,
      order: true,
      status: true,
      progress: true,
      moduleId: true,
      thumbnailUrl: true,
      module: true,
      contents: true,
      _count: {
        select: {
          contents: true
        }
      }
    },
    where: {
      id
    }
  })
}

export async function getAllTopics() {
  return prisma.topic.findMany({
    orderBy: [
      {
        module: {
          createdAt: 'desc'
        }
      },
      {
        order: 'asc'
      }
    ],
    include: {
      module: {
        include: {
          course: true
        }
      }
    }
  })
}

export async function getTopicsByModule(idModule: string) {
  return prisma.topic.findMany({
    where: {
      module: {
        id: idModule
      }
    },
    orderBy: {
      order: 'asc'
    }
  })
}

export async function getTopicsByCourse(idCourse: string) {
  return prisma.topic.findMany({
    where: {
      module: {
        course: {
          id: idCourse
        }
      }
    },
    orderBy: {
      order: 'asc'
    }
  })
}

export async function addTopic(topicData: Topic) {
  const moduleData = await getModule(topicData.moduleId)
  if (moduleData) {
    return await prisma.topic
      .create({
        data: topicData
      })
      .then((topic) => {
        //revalidatePath('/cadastro/topics')
        return success(
          `Sucesso ao cadastrar!`,
          `Tópico ${topic.title} cadastrado com sucesso!`
        )
      })
      .catch((reason) => {
        return error(
          `Erro ao cadastrar o tópico!`,
          `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
        )
      })
  } else {
    return error(
      `Erro ao cadastrar o tópico!`,
      `Reason: O Módulo não foi encontrado`
    )
  }
}

export async function updateTopic(topicData: Topic) {
  return await prisma.topic
    .update({
      data: topicData,
      where: {
        id: topicData.id
      }
    })
    .then((topic) => {
      //revalidatePath('/cadastro/topics')
      return success(
        `Sucesso ao atualizar!`,
        `Tópico ${topic.title} atualizado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar o tópico!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function deleteTopic(id: string) {
  return await prisma.topic
    .delete({
      where: {
        id: id
      }
    })
    .then((data) => {
      //revalidatePath('/cadastro/topics')
      return success(
        `Sucesso ao deletar o tópico!`,
        `Tópico ${data.title} excluído com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao deletar o tópico!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function getStatusOptions(
  search: string = '',
  id?: TopicStatus | String
) {
  const options = [
    {
      value: TopicStatus.DRAFT,
      label: 'Rascunho'
    },
    {
      value: TopicStatus.PUBLISHED,
      label: 'Publicado'
    }
  ].map((item) => ({ value: item.value, label: item.label }))

  return options
}

export async function shareTopic(topicId: string, userId: string){
    return prisma.sharedTopic.create({
        data: {
            topicId,
            userId,
            sharedAt: new Date()
        }
    });
}

export async function getSharedTopicsByUserId(userId: string){
    return prisma.sharedTopic.findMany({
        where: {
            userId
        },
        select: {
          id: true,
          topic: {
            select: {
              id: true,
              title: true,
            },
          },
          user: {
            select: {
              id: true,
              person: {
                select: {
                  name: true
                }
              }
            }
          },
          sharedAt: true,
        },
        
        orderBy: {
            sharedAt: 'desc'
        }
    });
}

export async function getSharedTopicByTopicId(topicId: string){
  return prisma.sharedTopic.findMany({
    where: {
      topicId
    },
    select: {
      id: true,
      topic: {
        select: {
          id: true,
          title: true,
        },
      },
      user: {
        select: {
          id: true,
          person: {
            select: {
              name: true
            }
          }
        }
      },
      sharedAt: true,
    },

    orderBy: {
      sharedAt: 'desc'
    }
  });
}

export async function getIsTopicSharedByUser(userId: string, topicId: string){
    return prisma.sharedTopic.count({
        where: {
            userId,
            topicId
        }
    });
}

export async function getSharedTopicById(id: string){
  return prisma.sharedTopic.findMany({
    where: {
      id
    },
    select: {
      id: true,
      topic: {
        select: {
          id: true,
          title: true,
        },
      },
      user: {
        select: {
          id: true,
          person: {
            select: {
              name: true
            }
          }
        }
      },
      sharedAt: true,
    },

    orderBy: {
      sharedAt: 'desc'
    }
  });
}

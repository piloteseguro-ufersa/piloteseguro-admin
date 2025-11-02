import { prisma } from '@/lib/prisma'
import { hashPass, sleep } from '@/lib/utils'

async function main() {
  console.log('Starting seeding...🌱')
  console.log('-----------------')

  const states = require('./data/states.json')

  states.map(async (state: any) => {
    await prisma.state.create({
      data: {
        id: state.id.toString(),
        name: state.name,
        abbreviation: state.abbreviation
      }
    })
  })

  await sleep(4000).then(async () => {
    console.log('States ✅')
    console.log('-----------------')
  })

  const cities = require('./data/cities.json')

  cities.map(async (city: any) => {
    await sleep(5)
    await prisma.city.create({
      data: {
        id: city.id.toString(),
        name: city.name,
        stateId: city.stateId.toString()
      }
    })
  })
  await sleep(4000).then(async () => {
    console.log('Cities ✅')
    console.log('-----------------')
  })
  
  await prisma.role.createMany({
    data: [
      {
        name: 'Admin',
        code: 'admin'
      },
      {
        name: 'Conteudista',
        code: 'publisher'
      },
      {
        name: 'Usuário',
        code: 'user'
      }
    ]
  })
  console.log('Roles ✅')
  console.log('-----------------')

  await prisma.person.create({
    data: {
      name: 'Administrador',
      cpf: '00000000000',
      telephone: '00 00000-0000',
      birthDate: new Date('1986-11-11'),
      gender: 'm',
      user: {
        create: {
          email: 'admin@piloteseguro.com.br',
          password: await hashPass('12345'),
          status: 'VERIFIED',
          verified: true,
          role: {
            connect: {
              id: (
                await prisma.role.findFirst({
                  where: {
                    code: 'admin'
                  },
                  select: {
                    id: true
                  }
                })
              )?.id
            }
          }
        }
      },
      state: {
        connect: {
          id: (
            await prisma.state.findFirst({
              where: {
                abbreviation: 'RN'
              },
              select: {
                id: true
              }
            })
          )?.id
        }
      },
      city: {
        connect: {
          id: (
            await prisma.city.findFirst({
              where: {
                name: {
                  equals: 'Mossoró'
                }
              },
              select: {
                id: true
              }
            })
          )?.id
        }
      }
    }
  })
  console.log('Users ✅')
  console.log('-----------------')

  const course = await prisma.course.create({
    data: {
      name: 'Curso de reciclagem para motoqueiros',
      description: 'Esse curso se destina a reciclagem de motoqueiros',
      startDate: new Date(),
      endDate: new Date('2024-12-31'),
      active: true
    }
  })

  console.log('Course ✅')
  console.log('-----------------')

  const module1 = await prisma.module.create({
    data: {
      title: 'Conhecendo a moto',
      description: 'Módulo destinado a estudar sobre as motos',
      order: 1,
      iconUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-icon.png',
      courseId: course.id
    }
  })

  const module2 = await prisma.module.create({
    data: {
      title: 'Cuidando da segurança',
      description:
        'Módulo destinado a estudar sobre medidas de segurança para o motoqueiro',
      order: 2,
      iconUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module2-icon.png',
      courseId: course.id
    }
  })

  const module3 = await prisma.module.create({
    data: {
      title: 'Legislação do motoqueiro',
      description:
        'Módulo destinado a estudar sobre o código brasileiro de trânsito.',
      order: 3,
      iconUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module3-icon.png',
      courseId: course.id
    }
  })

  console.log('Modules ✅')
  console.log('-----------------')

  const topic1M1 = await prisma.topic.create({
    data: {
      title: 'Tipos de motocicletas',
      description: 'Descreve os tipos de motocicletas',
      order: 1,
      thumbnailUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-topic1-thumbnail.png',
      moduleId: module1.id
    }
  })

  const topic2M1 = await prisma.topic.create({
    data: {
      title: 'Partes de motocicletas',
      description: 'Descreve as partes de uma motocicleta',
      order: 2,
      thumbnailUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-topic2-thumbnail.png',
      moduleId: module1.id
    }
  })

  const topic3M1 = await prisma.topic.create({
    data: {
      title: 'Moto e tecnologia',
      description:
        'Descreve os recursos tecnológicos presentes nas motocicletas atuais',
      order: 3,
      thumbnailUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-topic3-thumbnail.png',
      moduleId: module1.id
    }
  })

  console.log('Topics ✅')
  console.log('-----------------')

  await prisma.content.createMany({
    data: [
      {
        title: 'Vídeo principal da aula',
        description: 'Esse vídeo explica a aula de forma geral',
        content: '',
        mediaType: 'VIDEO',
        url: 'https://www.youtube.com/embed/Dh1OFSTFbuk?si=90oDo0GX077beFaP',
        order: 1,
        topicId: topic1M1.id
      },
      {
        title: 'Descrição inicial',
        description: 'Descrição inicial dos tipos de motos',
        content:
          'Quando falamos sobre motos e as suas diversas formas e variedades, surgem dúvidas do tipo:' +
          'qual moto mais se adequa ao meu estilo? Por isso, vamos apresentar quais tipos de motos existem e o que pode ser melhor para você.' +
          'Existe moto para todo terreno, as voltadas ao off-road pesado e também aquelas luxuosas prontas para encarar' +
          'longas viagens que poderiam ser exaustivas, caso a escolha do estilo fosse outra.',
        mediaType: 'TEXT',
        url: '',
        order: 2,
        topicId: topic1M1.id
      },
      {
        title: 'Ciclomotor heading',
        description: 'Ciclomotor heading',
        content: '1-Ciclomotor',
        mediaType: 'TEXT',
        url: '',
        order: 3,
        topicId: topic1M1.id
      },
      {
        title: 'Imagem do ciclomotor',
        description: 'Imagem do ciclomotor',
        content: '',
        mediaType: 'IMAGE',
        url: 'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-topic1-content-img1.png',
        order: 4,
        topicId: topic1M1.id
      }
    ]
  })

  console.log('Contents ✅')
  console.log('-----------------')

  /**Questions for module1 */
  const question1M1 = await prisma.question.create({
    data: {
      title:
        'Em ambiente urbano, qual o meio de transporte lhe permite maior agilidade ao deslocar-se entre diferentes locais?',
      code: 'CM001',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Carro',
        isCorrect: false,
        questionId: question1M1.id
      },
      {
        text: 'Ônibus',
        isCorrect: false,
        questionId: question1M1.id
      },
      {
        text: 'Moto',
        isCorrect: true,
        questionId: question1M1.id
      },
      {
        text: 'Bicicleta',
        isCorrect: false,
        questionId: question1M1.id
      }
    ]
  })

  const question2M1 = await prisma.question.create({
    data: {
      title:
        'Dos meios de transporte listados abaixo, qual possui o menor custo de aquisição e manutenção?',
      code: 'CM002',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question2-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Ônibus',
        isCorrect: false,
        questionId: question2M1.id
      },
      {
        text: 'Motocicleta',
        isCorrect: true,
        questionId: question2M1.id
      },
      {
        text: 'Carro',
        isCorrect: false,
        questionId: question2M1.id
      },
      {
        text: 'Quadriciclo',
        isCorrect: false,
        questionId: question2M1.id
      }
    ]
  })

  const question3M1 = await prisma.question.create({
    data: {
      title:
        'Qual destes componentes não são encontrados no motor de uma moto?',
      code: 'CM003',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Virabrequim',
        isCorrect: false,
        questionId: question3M1.id
      },
      {
        text: 'Pistão',
        isCorrect: false,
        questionId: question3M1.id
      },
      {
        text: 'Biela',
        isCorrect: false,
        questionId: question3M1.id
      },
      {
        text: 'Corrente',
        isCorrect: true,
        questionId: question3M1.id
      }
    ]
  })

  const question4M1 = await prisma.question.create({
    data: {
      title:
        'Qual a importância do óleo lubrificante para o motor da motocicleta?',
      code: 'CM004',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Lubrificar peças e diminuir desgaste ',
        isCorrect: true,
        questionId: question4M1.id
      },
      {
        text: 'Desgastar os componentes',
        isCorrect: false,
        questionId: question4M1.id
      },
      {
        text: 'Fundir o motor',
        isCorrect: false,
        questionId: question4M1.id
      },
      {
        text: 'Baixa a pressão no sistema',
        isCorrect: false,
        questionId: question4M1.id
      }
    ]
  })

  const question5M1 = await prisma.question.create({
    data: {
      title: 'O que não acontece quando falta óleo no motor da moto?',
      code: 'CM005',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Aumento do ruído do motor',
        isCorrect: false,
        questionId: question5M1.id
      },
      {
        text: 'Aumento de atrito entre os componentes',
        isCorrect: false,
        questionId: question5M1.id
      },
      {
        text: 'Motor não perde força',
        isCorrect: true,
        questionId: question5M1.id
      },
      {
        text: 'Desgaste de peças',
        isCorrect: false,
        questionId: question5M1.id
      }
    ]
  })

  const question6M1 = await prisma.question.create({
    data: {
      title: 'Qual a hora certa de trocar o óleo lubrificante do motor?',
      code: 'CM006',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'A cada 1.000 km',
        isCorrect: false,
        questionId: question6M1.id
      },
      {
        text: 'Na metade do recomendado pelo fabricante',
        isCorrect: false,
        questionId: question6M1.id
      },
      {
        text: 'A cada ano',
        isCorrect: false,
        questionId: question6M1.id
      },
      {
        text: 'Seguir o manual do proprietário',
        isCorrect: true,
        questionId: question6M1.id
      }
    ]
  })

  const question7M1 = await prisma.question.create({
    data: {
      title: 'Como saber se o óleo do motor está velho?',
      code: 'CM007',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Motor faz barulho quando é ligado',
        isCorrect: false,
        questionId: question7M1.id
      },
      {
        text: 'Motor vibrando em marcha lenta',
        isCorrect: false,
        questionId: question7M1.id
      },
      {
        text: 'Veículo com aceleração fraca',
        isCorrect: false,
        questionId: question7M1.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question7M1.id
      }
    ]
  })

  const question8M1 = await prisma.question.create({
    data: {
      title: 'Qual a função da vela do motor?',
      code: 'CM008',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Gerar faísca',
        isCorrect: true,
        questionId: question8M1.id
      },
      {
        text: 'Mover pistão',
        isCorrect: false,
        questionId: question8M1.id
      },
      {
        text: 'Misturar ar e combustível',
        isCorrect: false,
        questionId: question8M1.id
      },
      {
        text: 'Gerar força',
        isCorrect: false,
        questionId: question8M1.id
      }
    ]
  })

  const question9M1 = await prisma.question.create({
    data: {
      title: 'Qual destes sinais indicam problemas na vela de ignição da moto?',
      code: 'CM009',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Dificuldades na partida',
        isCorrect: false,
        questionId: question9M1.id
      },
      {
        text: 'Marcha lenta instável',
        isCorrect: false,
        questionId: question9M1.id
      },
      {
        text: 'Aumento no consumo de combustível',
        isCorrect: false,
        questionId: question9M1.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question9M1.id
      }
    ]
  })

  const question10M1 = await prisma.question.create({
    data: {
      title: 'O que causa problemas nas velas?',
      code: 'CM010',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Filtro de ar sujo',
        isCorrect: false,
        questionId: question10M1.id
      },
      {
        text: 'Combustível de má qualidade',
        isCorrect: false,
        questionId: question10M1.id
      },
      {
        text: 'Vela de ignição incorreta',
        isCorrect: false,
        questionId: question10M1.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question10M1.id
      }
    ]
  })

  const question11M1 = await prisma.question.create({
    data: {
      title: 'O que leva a energia gerada do motor a roda?',
      code: 'CM011',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Transmissão primária',
        isCorrect: false,
        questionId: question11M1.id
      },
      {
        text: 'Transmissão secundária',
        isCorrect: true,
        questionId: question11M1.id
      },
      {
        text: 'Pinhão',
        isCorrect: false,
        questionId: question11M1.id
      },
      {
        text: 'Coroa',
        isCorrect: false,
        questionId: question11M1.id
      }
    ]
  })

  const question12M1 = await prisma.question.create({
    data: {
      title: 'Como saber se o câmbio da moto está ruim?',
      code: 'CM012',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Marchas arranhando',
        isCorrect: false,
        questionId: question12M1.id
      },
      {
        text: 'Dificuldades ao trocar de marchas',
        isCorrect: false,
        questionId: question12M1.id
      },
      {
        text: 'Embreagem dura',
        isCorrect: false,
        questionId: question12M1.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question12M1.id
      }
    ]
  })

  const question13M1 = await prisma.question.create({
    data: {
      title: 'Como aumentar a vida útil da transmissão de uma motocicleta?',
      code: 'CM013',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Limpeza',
        isCorrect: false,
        questionId: question13M1.id
      },
      {
        text: 'Lubrificação',
        isCorrect: false,
        questionId: question13M1.id
      },
      {
        text: 'Utilizar menos freio motor',
        isCorrect: false,
        questionId: question13M1.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question13M1.id
      }
    ]
  })

  const question14M1 = await prisma.question.create({
    data: {
      title: 'O que é o kit transmissão em uma moto?',
      code: 'CM014',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Coroa, pinhão e corrente',
        isCorrect: true,
        questionId: question14M1.id
      },
      {
        text: 'Coroa, corrente e manopla',
        isCorrect: false,
        questionId: question14M1.id
      },
      {
        text: 'Coroa, pinhão e Manopla',
        isCorrect: false,
        questionId: question14M1.id
      },
      {
        text: 'Corrente, coroa e manopla',
        isCorrect: false,
        questionId: question14M1.id
      }
    ]
  })

  const question15M1 = await prisma.question.create({
    data: {
      title: 'Como aumentar a vida útil do kit de transmissão (corrente)?',
      code: 'CM015',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Realizar limpeza periódica',
        isCorrect: false,
        questionId: question15M1.id
      },
      {
        text: 'Regular a tensão da corrente',
        isCorrect: false,
        questionId: question15M1.id
      },
      {
        text: 'Lubrificar constantemente',
        isCorrect: false,
        questionId: question15M1.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question15M1.id
      }
    ]
  })

  const question16M1 = await prisma.question.create({
    data: {
      title: 'Onde fica o número de chassi de uma motocicleta?',
      code: 'CM016',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Motor',
        isCorrect: false,
        questionId: question16M1.id
      },
      {
        text: 'Embaixo do banco',
        isCorrect: false,
        questionId: question16M1.id
      },
      {
        text: 'Sob o guidão da moto, à frente do tanque',
        isCorrect: true,
        questionId: question16M1.id
      },
      {
        text: 'Eixo da roda',
        isCorrect: false,
        questionId: question16M1.id
      }
    ]
  })

  const question17M1 = await prisma.question.create({
    data: {
      title: 'O que é o chassi de uma motocicleta?',
      code: 'CM017',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Estrutura que suporta o peso da motocicleta',
        isCorrect: true,
        questionId: question17M1.id
      },
      {
        text: 'Estrutura onde está acoplado o motor',
        isCorrect: false,
        questionId: question17M1.id
      },
      {
        text: 'Estrutura que sustenta o garfo traseiro',
        isCorrect: false,
        questionId: question17M1.id
      },
      {
        text: 'Estrutura do cabeçote de direção',
        isCorrect: false,
        questionId: question17M1.id
      }
    ]
  })

  const question18M1 = await prisma.question.create({
    data: {
      title: 'Como aumentar a vida útil do pneu da motocicleta',
      code: 'CM018',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Calibrar corretamente',
        isCorrect: false,
        questionId: question18M1.id
      },
      {
        text: 'Verificar a calibragem semanalmente',
        isCorrect: false,
        questionId: question18M1.id
      },
      {
        text: 'Não exceder a capacidade de carga',
        isCorrect: false,
        questionId: question18M1.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question18M1.id
      }
    ]
  })

  const question19M1 = await prisma.question.create({
    data: {
      title: 'Qual a função do sistema de suspensão de uma motocicleta?',
      code: 'CM019',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Dificultar a frenagem',
        isCorrect: false,
        questionId: question19M1.id
      },
      {
        text: 'Proporcionar estabilidade ao veículo',
        isCorrect: true,
        questionId: question19M1.id
      },
      {
        text: 'Aumentar o impacto sofrido pelo condutor',
        isCorrect: false,
        questionId: question19M1.id
      },
      {
        text: 'Aumentar a insegurança do condutor',
        isCorrect: false,
        questionId: question19M1.id
      }
    ]
  })

  const question20M1 = await prisma.question.create({
    data: {
      title: 'O que causa a quebra de um amortecedor?',
      code: 'CM020',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module1.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Excesso de peso e/ou forte impacto',
        isCorrect: true,
        questionId: question20M1.id
      },
      {
        text: 'Transitar em estradas niveladas',
        isCorrect: false,
        questionId: question20M1.id
      },
      {
        text: 'Frenagens bruscas',
        isCorrect: false,
        questionId: question20M1.id
      },
      {
        text: 'Pilotagem defensiva',
        isCorrect: false,
        questionId: question20M1.id
      }
    ]
  })

  /** END Questions for module1 */

  /** Questions for module2 */
  const question1M2 = await prisma.question.create({
    data: {
      title:
        'Em ambiente urbano, qual o meio de transporte lhe permite maior agilidade ao deslocar-se entre diferentes locais?',
      code: 'CS001',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Carro',
        isCorrect: false,
        questionId: question1M2.id
      },
      {
        text: 'Ônibus',
        isCorrect: false,
        questionId: question1M2.id
      },
      {
        text: 'Moto',
        isCorrect: true,
        questionId: question1M2.id
      },
      {
        text: 'Bicicleta',
        isCorrect: false,
        questionId: question1M2.id
      }
    ]
  })

  const question2M2 = await prisma.question.create({
    data: {
      title:
        'Dos meios de transporte listados abaixo, qual possui o menor custo de aquisição e manutenção?',
      code: 'CS002',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question2-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Ônibus',
        isCorrect: false,
        questionId: question2M2.id
      },
      {
        text: 'Motocicleta',
        isCorrect: true,
        questionId: question2M2.id
      },
      {
        text: 'Carro',
        isCorrect: false,
        questionId: question2M2.id
      },
      {
        text: 'Quadriciclo',
        isCorrect: false,
        questionId: question2M2.id
      }
    ]
  })

  const question3M2 = await prisma.question.create({
    data: {
      title:
        'Qual destes componentes não são encontrados no motor de uma moto?',
      code: 'CS003',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Virabrequim',
        isCorrect: false,
        questionId: question3M2.id
      },
      {
        text: 'Pistão',
        isCorrect: false,
        questionId: question3M2.id
      },
      {
        text: 'Biela',
        isCorrect: false,
        questionId: question3M2.id
      },
      {
        text: 'Corrente',
        isCorrect: true,
        questionId: question3M2.id
      }
    ]
  })

  const question4M2 = await prisma.question.create({
    data: {
      title:
        'Qual a importância do óleo lubrificante para o motor da motocicleta?',
      code: 'CS004',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Lubrificar peças e diminuir desgaste ',
        isCorrect: true,
        questionId: question4M2.id
      },
      {
        text: 'Desgastar os componentes',
        isCorrect: false,
        questionId: question4M2.id
      },
      {
        text: 'Fundir o motor',
        isCorrect: false,
        questionId: question4M2.id
      },
      {
        text: 'Baixa a pressão no sistema',
        isCorrect: false,
        questionId: question4M2.id
      }
    ]
  })

  const question5M2 = await prisma.question.create({
    data: {
      title: 'O que não acontece quando falta óleo no motor da moto?',
      code: 'CS005',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Aumento do ruído do motor',
        isCorrect: false,
        questionId: question5M2.id
      },
      {
        text: 'Aumento de atrito entre os componentes',
        isCorrect: false,
        questionId: question5M2.id
      },
      {
        text: 'Motor não perde força',
        isCorrect: true,
        questionId: question5M2.id
      },
      {
        text: 'Desgaste de peças',
        isCorrect: false,
        questionId: question5M2.id
      }
    ]
  })

  const question6M2 = await prisma.question.create({
    data: {
      title: 'Qual a hora certa de trocar o óleo lubrificante do motor?',
      code: 'CS006',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'A cada 1.000 km',
        isCorrect: false,
        questionId: question6M2.id
      },
      {
        text: 'Na metade do recomendado pelo fabricante',
        isCorrect: false,
        questionId: question6M2.id
      },
      {
        text: 'A cada ano',
        isCorrect: false,
        questionId: question6M2.id
      },
      {
        text: 'Seguir o manual do proprietário',
        isCorrect: true,
        questionId: question6M2.id
      }
    ]
  })

  const question7M2 = await prisma.question.create({
    data: {
      title: 'Como saber se o óleo do motor está velho?',
      code: 'CS007',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Motor faz barulho quando é ligado',
        isCorrect: false,
        questionId: question7M2.id
      },
      {
        text: 'Motor vibrando em marcha lenta',
        isCorrect: false,
        questionId: question7M2.id
      },
      {
        text: 'Veículo com aceleração fraca',
        isCorrect: false,
        questionId: question7M2.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question7M2.id
      }
    ]
  })

  const question8M2 = await prisma.question.create({
    data: {
      title: 'Qual a função da vela do motor?',
      code: 'CS008',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Gerar faísca',
        isCorrect: true,
        questionId: question8M2.id
      },
      {
        text: 'Mover pistão',
        isCorrect: false,
        questionId: question8M2.id
      },
      {
        text: 'Misturar ar e combustível',
        isCorrect: false,
        questionId: question8M2.id
      },
      {
        text: 'Gerar força',
        isCorrect: false,
        questionId: question8M2.id
      }
    ]
  })

  const question9M2 = await prisma.question.create({
    data: {
      title: 'Qual destes sinais indicam problemas na vela de ignição da moto?',
      code: 'CS009',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Dificuldades na partida',
        isCorrect: false,
        questionId: question9M2.id
      },
      {
        text: 'Marcha lenta instável',
        isCorrect: false,
        questionId: question9M2.id
      },
      {
        text: 'Aumento no consumo de combustível',
        isCorrect: false,
        questionId: question9M2.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question9M2.id
      }
    ]
  })

  const question10M2 = await prisma.question.create({
    data: {
      title: 'O que causa problemas nas velas?',
      code: 'CS010',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Filtro de ar sujo',
        isCorrect: false,
        questionId: question10M2.id
      },
      {
        text: 'Combustível de má qualidade',
        isCorrect: false,
        questionId: question10M2.id
      },
      {
        text: 'Vela de ignição incorreta',
        isCorrect: false,
        questionId: question10M2.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question10M2.id
      }
    ]
  })

  const question11M2 = await prisma.question.create({
    data: {
      title: 'O que leva a energia gerada do motor a roda?',
      code: 'CS011',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Transmissão primária',
        isCorrect: false,
        questionId: question11M2.id
      },
      {
        text: 'Transmissão secundária',
        isCorrect: true,
        questionId: question11M2.id
      },
      {
        text: 'Pinhão',
        isCorrect: false,
        questionId: question11M2.id
      },
      {
        text: 'Coroa',
        isCorrect: false,
        questionId: question11M2.id
      }
    ]
  })

  const question12M2 = await prisma.question.create({
    data: {
      title: 'Como saber se o câmbio da moto está ruim?',
      code: 'CS012',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Marchas arranhando',
        isCorrect: false,
        questionId: question12M2.id
      },
      {
        text: 'Dificuldades ao trocar de marchas',
        isCorrect: false,
        questionId: question12M2.id
      },
      {
        text: 'Embreagem dura',
        isCorrect: false,
        questionId: question12M2.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question12M2.id
      }
    ]
  })

  const question13M2 = await prisma.question.create({
    data: {
      title: 'Como aumentar a vida útil da transmissão de uma motocicleta?',
      code: 'CS013',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Limpeza',
        isCorrect: false,
        questionId: question13M2.id
      },
      {
        text: 'Lubrificação',
        isCorrect: false,
        questionId: question13M2.id
      },
      {
        text: 'Utilizar menos freio motor',
        isCorrect: false,
        questionId: question13M2.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question13M2.id
      }
    ]
  })

  const question14M2 = await prisma.question.create({
    data: {
      title: 'O que é o kit transmissão em uma moto?',
      code: 'CS014',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Coroa, pinhão e corrente',
        isCorrect: true,
        questionId: question14M2.id
      },
      {
        text: 'Coroa, corrente e manopla',
        isCorrect: false,
        questionId: question14M2.id
      },
      {
        text: 'Coroa, pinhão e Manopla',
        isCorrect: false,
        questionId: question14M2.id
      },
      {
        text: 'Corrente, coroa e manopla',
        isCorrect: false,
        questionId: question14M2.id
      }
    ]
  })

  const question15M2 = await prisma.question.create({
    data: {
      title: 'Como aumentar a vida útil do kit de transmissão (corrente)?',
      code: 'CS015',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Realizar limpeza periódica',
        isCorrect: false,
        questionId: question15M2.id
      },
      {
        text: 'Regular a tensão da corrente',
        isCorrect: false,
        questionId: question15M2.id
      },
      {
        text: 'Lubrificar constantemente',
        isCorrect: false,
        questionId: question15M2.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question15M2.id
      }
    ]
  })

  const question16M2 = await prisma.question.create({
    data: {
      title: 'Onde fica o número de chassi de uma motocicleta?',
      code: 'CS016',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Motor',
        isCorrect: false,
        questionId: question16M2.id
      },
      {
        text: 'Embaixo do banco',
        isCorrect: false,
        questionId: question16M2.id
      },
      {
        text: 'Sob o guidão da moto, à frente do tanque',
        isCorrect: true,
        questionId: question16M2.id
      },
      {
        text: 'Eixo da roda',
        isCorrect: false,
        questionId: question16M2.id
      }
    ]
  })

  const question17M2 = await prisma.question.create({
    data: {
      title: 'O que é o chassi de uma motocicleta?',
      code: 'CS017',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Estrutura que suporta o peso da motocicleta',
        isCorrect: true,
        questionId: question17M2.id
      },
      {
        text: 'Estrutura onde está acoplado o motor',
        isCorrect: false,
        questionId: question17M2.id
      },
      {
        text: 'Estrutura que sustenta o garfo traseiro',
        isCorrect: false,
        questionId: question17M2.id
      },
      {
        text: 'Estrutura do cabeçote de direção',
        isCorrect: false,
        questionId: question17M2.id
      }
    ]
  })

  const question18M2 = await prisma.question.create({
    data: {
      title: 'Como aumentar a vida útil do pneu da motocicleta',
      code: 'CS018',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Calibrar corretamente',
        isCorrect: false,
        questionId: question18M2.id
      },
      {
        text: 'Verificar a calibragem semanalmente',
        isCorrect: false,
        questionId: question18M2.id
      },
      {
        text: 'Não exceder a capacidade de carga',
        isCorrect: false,
        questionId: question18M2.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question18M2.id
      }
    ]
  })

  const question19M2 = await prisma.question.create({
    data: {
      title: 'Qual a função do sistema de suspensão de uma motocicleta?',
      code: 'CS019',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Dificultar a frenagem',
        isCorrect: false,
        questionId: question19M2.id
      },
      {
        text: 'Proporcionar estabilidade ao veículo',
        isCorrect: true,
        questionId: question19M2.id
      },
      {
        text: 'Aumentar o impacto sofrido pelo condutor',
        isCorrect: false,
        questionId: question19M2.id
      },
      {
        text: 'Aumentar a insegurança do condutor',
        isCorrect: false,
        questionId: question19M2.id
      }
    ]
  })

  const question20M2 = await prisma.question.create({
    data: {
      title: 'O que causa a quebra de um amortecedor?',
      code: 'CS020',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module2.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Excesso de peso e/ou forte impacto',
        isCorrect: true,
        questionId: question20M2.id
      },
      {
        text: 'Transitar em estradas niveladas',
        isCorrect: false,
        questionId: question20M2.id
      },
      {
        text: 'Frenagens bruscas',
        isCorrect: false,
        questionId: question20M2.id
      },
      {
        text: 'Pilotagem defensiva',
        isCorrect: false,
        questionId: question20M2.id
      }
    ]
  })
  /** END Questions for module2 */

  /** Questions for module3 */
  const question1M3 = await prisma.question.create({
    data: {
      title:
        'Em ambiente urbano, qual o meio de transporte lhe permite maior agilidade ao deslocar-se entre diferentes locais?',
      code: 'LM001',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Carro',
        isCorrect: false,
        questionId: question1M3.id
      },
      {
        text: 'Ônibus',
        isCorrect: false,
        questionId: question1M3.id
      },
      {
        text: 'Moto',
        isCorrect: true,
        questionId: question1M3.id
      },
      {
        text: 'Bicicleta',
        isCorrect: false,
        questionId: question1M3.id
      }
    ]
  })

  const question2M3 = await prisma.question.create({
    data: {
      title:
        'Dos meios de transporte listados abaixo, qual possui o menor custo de aquisição e manutenção?',
      code: 'LM002',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question2-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Ônibus',
        isCorrect: false,
        questionId: question2M3.id
      },
      {
        text: 'Motocicleta',
        isCorrect: true,
        questionId: question2M3.id
      },
      {
        text: 'Carro',
        isCorrect: false,
        questionId: question2M3.id
      },
      {
        text: 'Quadriciclo',
        isCorrect: false,
        questionId: question2M3.id
      }
    ]
  })

  const question3M3 = await prisma.question.create({
    data: {
      title:
        'Qual destes componentes não são encontrados no motor de uma moto?',
      code: 'LM003',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Virabrequim',
        isCorrect: false,
        questionId: question3M3.id
      },
      {
        text: 'Pistão',
        isCorrect: false,
        questionId: question3M3.id
      },
      {
        text: 'Biela',
        isCorrect: false,
        questionId: question3M3.id
      },
      {
        text: 'Corrente',
        isCorrect: true,
        questionId: question3M3.id
      }
    ]
  })

  const question4M3 = await prisma.question.create({
    data: {
      title:
        'Qual a importância do óleo lubrificante para o motor da motocicleta?',
      code: 'LM004',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Lubrificar peças e diminuir desgaste ',
        isCorrect: true,
        questionId: question4M3.id
      },
      {
        text: 'Desgastar os componentes',
        isCorrect: false,
        questionId: question4M3.id
      },
      {
        text: 'Fundir o motor',
        isCorrect: false,
        questionId: question4M3.id
      },
      {
        text: 'Baixa a pressão no sistema',
        isCorrect: false,
        questionId: question4M3.id
      }
    ]
  })

  const question5M3 = await prisma.question.create({
    data: {
      title: 'O que não acontece quando falta óleo no motor da moto?',
      code: 'LM005',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Aumento do ruído do motor',
        isCorrect: false,
        questionId: question5M3.id
      },
      {
        text: 'Aumento de atrito entre os componentes',
        isCorrect: false,
        questionId: question5M3.id
      },
      {
        text: 'Motor não perde força',
        isCorrect: true,
        questionId: question5M3.id
      },
      {
        text: 'Desgaste de peças',
        isCorrect: false,
        questionId: question5M3.id
      }
    ]
  })

  const question6M3 = await prisma.question.create({
    data: {
      title: 'Qual a hora certa de trocar o óleo lubrificante do motor?',
      code: 'LM006',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'A cada 1.000 km',
        isCorrect: false,
        questionId: question6M3.id
      },
      {
        text: 'Na metade do recomendado pelo fabricante',
        isCorrect: false,
        questionId: question6M3.id
      },
      {
        text: 'A cada ano',
        isCorrect: false,
        questionId: question6M3.id
      },
      {
        text: 'Seguir o manual do proprietário',
        isCorrect: true,
        questionId: question6M3.id
      }
    ]
  })

  const question7M3 = await prisma.question.create({
    data: {
      title: 'Como saber se o óleo do motor está velho?',
      code: 'LM007',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Motor faz barulho quando é ligado',
        isCorrect: false,
        questionId: question7M3.id
      },
      {
        text: 'Motor vibrando em marcha lenta',
        isCorrect: false,
        questionId: question7M3.id
      },
      {
        text: 'Veículo com aceleração fraca',
        isCorrect: false,
        questionId: question7M3.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question7M3.id
      }
    ]
  })

  const question8M3 = await prisma.question.create({
    data: {
      title: 'Qual a função da vela do motor?',
      code: 'LM008',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Gerar faísca',
        isCorrect: true,
        questionId: question8M3.id
      },
      {
        text: 'Mover pistão',
        isCorrect: false,
        questionId: question8M3.id
      },
      {
        text: 'Misturar ar e combustível',
        isCorrect: false,
        questionId: question8M3.id
      },
      {
        text: 'Gerar força',
        isCorrect: false,
        questionId: question8M3.id
      }
    ]
  })

  const question9M3 = await prisma.question.create({
    data: {
      title: 'Qual destes sinais indicam problemas na vela de ignição da moto?',
      code: 'LM009',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Dificuldades na partida',
        isCorrect: false,
        questionId: question9M3.id
      },
      {
        text: 'Marcha lenta instável',
        isCorrect: false,
        questionId: question9M3.id
      },
      {
        text: 'Aumento no consumo de combustível',
        isCorrect: false,
        questionId: question9M3.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question9M3.id
      }
    ]
  })

  const question10M3 = await prisma.question.create({
    data: {
      title: 'O que causa problemas nas velas?',
      code: 'LM010',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Filtro de ar sujo',
        isCorrect: false,
        questionId: question10M3.id
      },
      {
        text: 'Combustível de má qualidade',
        isCorrect: false,
        questionId: question10M3.id
      },
      {
        text: 'Vela de ignição incorreta',
        isCorrect: false,
        questionId: question10M3.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question10M3.id
      }
    ]
  })

  const question11M3 = await prisma.question.create({
    data: {
      title: 'O que leva a energia gerada do motor a roda?',
      code: 'LM011',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Transmissão primária',
        isCorrect: false,
        questionId: question11M3.id
      },
      {
        text: 'Transmissão secundária',
        isCorrect: true,
        questionId: question11M3.id
      },
      {
        text: 'Pinhão',
        isCorrect: false,
        questionId: question11M3.id
      },
      {
        text: 'Coroa',
        isCorrect: false,
        questionId: question11M3.id
      }
    ]
  })

  const question12M3 = await prisma.question.create({
    data: {
      title: 'Como saber se o câmbio da moto está ruim?',
      code: 'LM012',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Marchas arranhando',
        isCorrect: false,
        questionId: question12M3.id
      },
      {
        text: 'Dificuldades ao trocar de marchas',
        isCorrect: false,
        questionId: question12M3.id
      },
      {
        text: 'Embreagem dura',
        isCorrect: false,
        questionId: question12M3.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question12M3.id
      }
    ]
  })

  const question13M3 = await prisma.question.create({
    data: {
      title: 'Como aumentar a vida útil da transmissão de uma motocicleta?',
      code: 'LM013',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Limpeza',
        isCorrect: false,
        questionId: question13M3.id
      },
      {
        text: 'Lubrificação',
        isCorrect: false,
        questionId: question13M3.id
      },
      {
        text: 'Utilizar menos freio motor',
        isCorrect: false,
        questionId: question13M3.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question13M3.id
      }
    ]
  })

  const question14M3 = await prisma.question.create({
    data: {
      title: 'O que é o kit transmissão em uma moto?',
      code: 'LM014',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Coroa, pinhão e corrente',
        isCorrect: true,
        questionId: question14M3.id
      },
      {
        text: 'Coroa, corrente e manopla',
        isCorrect: false,
        questionId: question14M3.id
      },
      {
        text: 'Coroa, pinhão e Manopla',
        isCorrect: false,
        questionId: question14M3.id
      },
      {
        text: 'Corrente, coroa e manopla',
        isCorrect: false,
        questionId: question14M3.id
      }
    ]
  })

  const question15M3 = await prisma.question.create({
    data: {
      title: 'Como aumentar a vida útil do kit de transmissão (corrente)?',
      code: 'LM015',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Realizar limpeza periódica',
        isCorrect: false,
        questionId: question15M3.id
      },
      {
        text: 'Regular a tensão da corrente',
        isCorrect: false,
        questionId: question15M3.id
      },
      {
        text: 'Lubrificar constantemente',
        isCorrect: false,
        questionId: question15M3.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question15M3.id
      }
    ]
  })

  const question16M3 = await prisma.question.create({
    data: {
      title: 'Onde fica o número de chassi de uma motocicleta?',
      code: 'LM016',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Motor',
        isCorrect: false,
        questionId: question16M3.id
      },
      {
        text: 'Embaixo do banco',
        isCorrect: false,
        questionId: question16M3.id
      },
      {
        text: 'Sob o guidão da moto, à frente do tanque',
        isCorrect: true,
        questionId: question16M3.id
      },
      {
        text: 'Eixo da roda',
        isCorrect: false,
        questionId: question16M3.id
      }
    ]
  })

  const question17M3 = await prisma.question.create({
    data: {
      title: 'O que é o chassi de uma motocicleta?',
      code: 'LM017',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Estrutura que suporta o peso da motocicleta',
        isCorrect: true,
        questionId: question17M3.id
      },
      {
        text: 'Estrutura onde está acoplado o motor',
        isCorrect: false,
        questionId: question17M3.id
      },
      {
        text: 'Estrutura que sustenta o garfo traseiro',
        isCorrect: false,
        questionId: question17M3.id
      },
      {
        text: 'Estrutura do cabeçote de direção',
        isCorrect: false,
        questionId: question17M3.id
      }
    ]
  })

  const question18M3 = await prisma.question.create({
    data: {
      title: 'Como aumentar a vida útil do pneu da motocicleta',
      code: 'LM018',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Calibrar corretamente',
        isCorrect: false,
        questionId: question18M3.id
      },
      {
        text: 'Verificar a calibragem semanalmente',
        isCorrect: false,
        questionId: question18M3.id
      },
      {
        text: 'Não exceder a capacidade de carga',
        isCorrect: false,
        questionId: question18M3.id
      },
      {
        text: 'Todas estão corretas',
        isCorrect: true,
        questionId: question18M3.id
      }
    ]
  })

  const question19M3 = await prisma.question.create({
    data: {
      title: 'Qual a função do sistema de suspensão de uma motocicleta?',
      code: 'LM019',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Dificultar a frenagem',
        isCorrect: false,
        questionId: question19M3.id
      },
      {
        text: 'Proporcionar estabilidade ao veículo',
        isCorrect: true,
        questionId: question19M3.id
      },
      {
        text: 'Aumentar o impacto sofrido pelo condutor',
        isCorrect: false,
        questionId: question19M3.id
      },
      {
        text: 'Aumentar a insegurança do condutor',
        isCorrect: false,
        questionId: question19M3.id
      }
    ]
  })

  const question20M3 = await prisma.question.create({
    data: {
      title: 'O que causa a quebra de um amortecedor?',
      code: 'LM020',
      imageUrl:
        'https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-questionnarie-question1-img1.png',
      content: '',
      moduleId: module3.id
    }
  })

  await prisma.choice.createMany({
    data: [
      {
        text: 'Excesso de peso e/ou forte impacto',
        isCorrect: true,
        questionId: question20M3.id
      },
      {
        text: 'Transitar em estradas niveladas',
        isCorrect: false,
        questionId: question20M3.id
      },
      {
        text: 'Frenagens bruscas',
        isCorrect: false,
        questionId: question20M3.id
      },
      {
        text: 'Pilotagem defensiva',
        isCorrect: false,
        questionId: question20M3.id
      }
    ]
  })
  /** END Questions for module3 */

  console.log('Questions ✅')
  console.log('-----------------')

  await prisma.scoreType.createMany({
    data: [
      {
        name: 'COMPLETAR_AULA',
        score: 50
      },
      {
        name: 'COMPLETAR_TESTE_100',
        score: 100
      },
      {
        name: 'COMPLETAR_TESTE_85',
        score: 85
      },
      {
        name: 'COMPLETAR_TESTE_70',
        score: 70
      },
      {
        name: 'RESPONDER_QUESTAO_CORRETA',
        score: 10
      },
      {
        name: 'COMENTAR_AULA',
        score: 5
      },
      {
        name: 'CURTIR',
        score: 2
      },
      {
        name: 'COMPARTILHAR',
        score: 20
      },
      {
        name: 'COMPLETAR_FASE',
        score: 200
      },
      {
        name: 'SEMANAL_ACESSO',
        score: 20
      },
      {
        name: 'SEMANAL_VIDEO',
        score: 30
      }
    ]
  })

  console.log('Score Type ✅')
  console.log('-----------------')
 
  await prisma.driverUserLevel.createMany({
    data: [
      {
        id: 1,
        name: 'Básico',
        points: 1300,
      },
      {
        id: 2,
        name: 'Iniciante',
        points: 2600,
      },
      {
        id: 3,
        name: 'Intermediário',
        points: 3900,
      },
      {
        id: 4,
        name: 'Avançado',
        points: 5200,
      },
      {
        id: 5,
        name: 'Expert',
        points: 6500,
      },
      {
        id: 6,
        name: 'Mestre',
        points: 7800,
      },
    ]
  });

  await sleep(4000).then(async () => {
    console.log('Driver User Level ✅')
    console.log('-----------------')
  })

}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

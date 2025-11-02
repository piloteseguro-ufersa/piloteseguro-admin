'use server'

import { userValidation } from '@/app/admin/sistema/usuarios/columns'
import { UserPerson } from '@/interfaces/userPerson'
import { authOptions } from '@/lib/auth'
import { generateToken } from '@/lib/jwt'
import { prisma } from '@/lib/prisma'
import { error, getRandomNumber, hashPass, success } from '@/lib/utils'
import Mail from '@/services/server/mail'
import { LikeType, Person, User } from '@prisma/client'
import { render } from '@react-email/render'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import UnapprovedUserEmail from '../../../emails/unapproved-user'
import ConfirmationEmail from '../../../emails/user-confirmation'
import UserForgotPasswordEmail from '../../../emails/user-forgot-password'

export async function getStartOfDay(date: any) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export async function getEndOfDay(date: any) {
  const d = new Date(date)
  d.setHours(23, 59, 59, 999)
  return d
}

export async function getUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: {
      email
    },
    include: { person: true, role: true }
  })
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: {
      id
    },
    include: {
      person: {
        include: {
          city: {
            include: {
              state: true
            }
          }
        }
      }
    }
  })
}

export async function getUserByDeviceId(deviceId: string) {
  return prisma.user.findUnique({
    where: {
      deviceId
    },
    include: { person: true, role: true }
  })
}

export async function getUser(id: string) {
  return await prisma.user.findUnique({
    select: {
      id: true,
      email: true,
      password: false,
      status: true,
      verified: true,
      createdAt: true,
      updatedAt: true,
      person: true,
      roleId: true,
      profileImgUrl: true
    },
    where: {
      id
    }
  })
}

export async function getUsers(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  return await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      password: false,
      status: true,
      verified: true,
      createdAt: true,
      updatedAt: true,
      role: true,
      person: {
        include: {
          city: true
        }
      }
    },
    where: {
      AND: [
        {
          person: {
            AND: [
              {
                OR: [
                  { stateId: state },
                  {
                    city: {
                      stateId: state
                    }
                  }
                ]
              },
              {
                cityId: city,
                gender: gender
              }
            ]
          }
        },
        ...(start || end
          ? [
              {
                createdAt: {
                  ...(start && { gte: await getStartOfDay(start) }),
                  ...(end && { lte: await getEndOfDay(end) })
                }
              }
            ]
          : [])
      ]
    },
    orderBy: {
      email: 'asc'
    }
  })
}

export async function getUncompletedUsers() {
  return await prisma.person.findMany({
    where: {
      OR: [
        {
          addressProofUrl: {
            equals: null
          }
        },
        {
          cnhUrl: {
            equals: null
          }
        },
        {
          addressProofUrl: {
            equals: ''
          }
        },
        {
          cnhUrl: {
            equals: ''
          }
        }
      ]
    }
  })
}

export async function countUncompletedUsers(
  state?: string,
  city?: string,
  gender?: string
) {
  return await prisma.user.aggregate({
    _count: true,
    where: {
      person: {
        AND: [
          {
            OR: [
              {
                addressProofUrl: {
                  equals: null
                }
              },
              {
                cnhUrl: {
                  equals: null
                }
              },
              {
                addressProofUrl: {
                  equals: ''
                }
              },
              {
                cnhUrl: {
                  equals: ''
                }
              }
            ]
          },
          {
            AND: [
              {
                OR: [
                  { stateId: state },
                  {
                    city: {
                      stateId: state
                    }
                  }
                ]
              },
              {
                cityId: city,
                gender: gender
              }
            ]
          }
        ]
      }
    }
  })
}

export async function countCompletedUsers(
  state?: string,
  city?: string,
  gender?: string
) {
  return await prisma.user.aggregate({
    _count: true,
    where: {
      person: {
        AND: [
          {
            addressProofUrl: {
              not: null
            }
          },
          {
            cnhUrl: {
              not: null
            }
          },
          {
            addressProofUrl: {
              not: ''
            }
          },
          {
            cnhUrl: {
              not: ''
            }
          },
          {
            OR: [
              { stateId: state },
              {
                city: {
                  stateId: state
                }
              }
            ]
          },
          {
            cityId: city,
            gender: gender
          }
        ]
      }
    }
  })
}

export async function countAccidentedUsers(
  state?: string,
  city?: string,
  gender?: string
) {
  return await prisma.user.aggregate({
    _count: true,
    where: {
      person: {
        accident: true,
        AND: [
          {
            OR: [
              { stateId: state },
              {
                city: {
                  stateId: state
                }
              }
            ]
          },
          {
            cityId: city,
            gender: gender
          }
        ],
        addressProofUrl: {
          not: null
        },
        cpf: {
          not: null
        }
      },
      profileImgUrl: {
        not: null
      }
    }
  })
}

export async function countNotAccidentedUsers(
  state?: string,
  city?: string,
  gender?: string
) {
  return await prisma.user.aggregate({
    _count: true,
    where: {
      person: {
        OR: [
          {
            accident: false
          },
          {
            accident: null
          }
        ],
        AND: [
          {
            OR: [
              { stateId: state },
              {
                city: {
                  stateId: state
                }
              }
            ]
          },
          {
            cityId: city,
            gender: gender
          }
        ],
        addressProofUrl: {
          not: null
        },
        cpf: {
          not: null
        }
      },
      profileImgUrl: {
        not: null
      }
    }
  })
}

export async function countSignUpBanner(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  if (city && Number.isNaN(city)) return false
  if (gender && gender !== 'm' && gender !== 'f') return false

  const sql = `
        select TO_CHAR(u."createdAt"::date, 'DD/MM/YYYY') as name, CAST(COUNT(*) AS INTEGER) AS total 
        from "User" u 
        inner join "Person" p on p.id = u."personId"
        where
          1 = 1
          ${
            start && end
              ? `and u."createdAt"::date BETWEEN '${
                  start.toISOString().split('T')[0]
                }'::date AND '${end.toISOString().split('T')[0]}'::date`
              : ''
          }
          ${state ? ` and p."stateId" = '${state}'` : ''}
          ${city ? ` and p."cityId" = '${city}'` : ''}
          ${gender ? `and p."gender" = '${gender}'` : ''}      
        GROUP BY 
          u."createdAt"::date
        order BY
          u."createdAt"::date
         `
  const result = await prisma.$queryRawUnsafe<any[]>(sql)

  const somaTotal = result.reduce(
    (acumulador, item) => acumulador + item.total,
    0
  )
  return somaTotal
}

export async function countSignUpUsers(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  if (city && Number.isNaN(city)) return false
  if (gender && gender !== 'm' && gender !== 'f') return false

  const sql = `
        select TO_CHAR(u."createdAt"::date, 'DD/MM/YYYY') as name, CAST(COUNT(*) AS INTEGER) AS total 
        from "User" u 
        inner join "Person" p on p.id = u."personId"
        where
          1 = 1
          ${
            start && end
              ? `and u."createdAt"::date BETWEEN '${
                  start.toISOString().split('T')[0]
                }'::date AND '${end.toISOString().split('T')[0]}'::date`
              : ''
          }
          ${state ? ` and p."stateId" = '${state}'` : ''}
          ${city ? ` and p."cityId" = '${city}'` : ''}
          ${gender ? `and p."gender" = '${gender}'` : ''}      
        GROUP BY 
          u."createdAt"::date
        order BY
          u."createdAt"::date
         `
  return await prisma.$queryRawUnsafe<any[]>(sql)
}

export async function countInteractionUsers(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  if (city && Number.isNaN(city)) return false
  if (gender && gender !== 'm' && gender !== 'f') return false

  const sql = `
        select TO_CHAR(us."createdAt"::date, 'DD/MM/YYYY') as name, CAST(COUNT(*) AS INTEGER) AS total 
        from "UserScore" us 
        inner join "User" u on us."userId" = u.id
        inner join "Person" p on p.id = u."personId"
        where
          1 = 1
          ${
            start && end
              ? `and us."createdAt"::date BETWEEN '${
                  start.toISOString().split('T')[0]
                }'::date AND '${end.toISOString().split('T')[0]}'::date`
              : ''
          }
          ${state ? ` and p."stateId" = '${state}'` : ''}
          ${city ? ` and p."cityId" = '${city}'` : ''}
          ${gender ? `and p."gender" = '${gender}'` : ''}      
        GROUP BY 
          us."createdAt"::date
        order BY
          us."createdAt"::date
         `
  return await prisma.$queryRawUnsafe<any[]>(sql)
}

export async function countCertificateBanner(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  if (city && Number.isNaN(city)) return false
  if (gender && gender !== 'm' && gender !== 'f') return false

  const sql = `
        select TO_CHAR(c."createdAt"::date, 'DD/MM/YYYY') as name, CAST(COUNT(*) AS INTEGER) AS total 
        from "Certificate" c 
        inner join "User" u on c."userId" = u.id
        inner join "Person" p on p.id = u."personId"
        where
          1 = 1
          ${
            start && end
              ? `and c."createdAt"::date BETWEEN '${
                  start.toISOString().split('T')[0]
                }'::date AND '${end.toISOString().split('T')[0]}'::date`
              : ''
          }
          ${state ? ` and p."stateId" = '${state}'` : ''}
          ${city ? ` and p."cityId" = '${city}'` : ''}
          ${gender ? `and p."gender" = '${gender}'` : ''}      
        GROUP BY 
          c."createdAt"::date
        order BY
          c."createdAt"::date
         `
  const result = await prisma.$queryRawUnsafe<any[]>(sql)

  const somaTotal = result.reduce(
    (acumulador, item) => acumulador + item.total,
    0
  )
  return somaTotal
}

export async function countCertificateUsers(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  if (city && Number.isNaN(city)) return false
  if (gender && gender !== 'm' && gender !== 'f') return false

  const sql = `
        select TO_CHAR(c."createdAt"::date, 'DD/MM/YYYY') as name, CAST(COUNT(*) AS INTEGER) AS total 
        from "Certificate" c 
        inner join "User" u on c."userId" = u.id
        inner join "Person" p on p.id = u."personId"
        where
          1 = 1
          ${
            start && end
              ? `and c."createdAt"::date BETWEEN '${
                  start.toISOString().split('T')[0]
                }'::date AND '${end.toISOString().split('T')[0]}'::date`
              : ''
          }
          ${state ? ` and p."stateId" = '${state}'` : ''}
          ${city ? ` and p."cityId" = '${city}'` : ''}
          ${gender ? `and p."gender" = '${gender}'` : ''}      
        GROUP BY 
          c."createdAt"::date
        order BY
          c."createdAt"::date
         `
  return await prisma.$queryRawUnsafe<any[]>(sql)
}

export async function countAgeUsers(
  state?: string,
  city?: string,
  gender?: string
) {
  if (city && Number.isNaN(city)) return false
  if (gender && gender !== 'm' && gender !== 'f') return false

  const sql = `SELECT "userAge", COUNT("userAge") FROM (
                SELECT date_part('year', AGE("birthDate")) as "userAge" FROM "Person" 
                WHERE "birthDate" is not null 
                ${state ? ` and "stateId" = '${state}'` : ''} 
                ${city ? ` and "cityId" = '${city}'` : ''} 
                ${gender ? `and "gender" = '${gender}'` : ''}
              ) as ages
              WHERE "userAge" >= 18 and "userAge" <= 100
              GROUP BY "userAge"
              ORDER BY "userAge"`

  return await prisma.$queryRawUnsafe<any[]>(sql)
}

export async function reportUsers(
  state: string | undefined = undefined,
  city: string | undefined = undefined,
  notice?: boolean
) {
  if (notice && typeof notice !== 'boolean') {
    return []
  }

  const sql = `select c."name" as city, s."abbreviation" as state, count(p.*) as "totalUsers", count(e.*) as enrollments, count(ce.*) as certificates, count(pa.*) as accidents, count(pu.*) as incomplete
  from "User" u 
  inner join "Person" p  on (u."personId" = p.id)
  left join "Person" pa on (u."personId" = pa.id and pa.accident = true)
  left join "Person" pu on (u."personId" = pu.id and pu."addressProofUrl" is null)
  inner join "City" c on (p."cityId" = c.id)
  ${!!notice ? 'inner join "Vacancy" v on (v."cityId" = c.id)' : ''}
  inner join "State" s on (c."stateId" = s.id ${
    !!state ? `and (s.id = '${state}' or c."stateId" = '${state}')` : ''
  } ${!!city ? `and c.id = '${city}'` : ''})
  left join "Enrollment" e ON (e."userId" = u.id)
  left join "Certificate" ce on (ce."userId" = u.id)
  group by city, state
  order by "totalUsers" desc`

  return await prisma.$queryRawUnsafe<any[]>(sql)
}

export async function reportListUsers(
  state: string | undefined,
  city: string | undefined
) {
  const sql = `select
  distinct u.id, 
	p.name,
	c."name" as city, 
	s."abbreviation" as state, 
	case  
		when exists (select from "Enrollment" e where e."userId" = u.id) then 1 else 0
	end as enrolled,
	case  
		when exists (select from "Certificate" ce where ce."userId" = u.id) then 1 else 0
	end as certificate,
  p.accident
from "User" u 
  inner join "Person" p  on (u."personId" = p.id)
  left join "Person" pa on (u."personId" = pa.id and pa.accident = true)
  left join "Person" pu on (u."personId" = pu.id and pu."addressProofUrl" is null)
  inner join "City" c on (p."cityId" = c.id)
  inner join "State" s on (c."stateId" = s.id)
  left join "Enrollment" e ON (e."userId" = u.id)
  left join "Certificate" ce on (ce."userId" = u.id)
where ${!!state && `s.id = '${state}'`} ${
    !!city ? `and c.id = '${city}'` : ' and 1=1'
  }
order by enrolled desc, certificate desc, p.name`

  return await prisma.$queryRawUnsafe<any[]>(sql)
}

export async function getSelectedUsers(
  state?: string,
  city?: string,
  gender?: string
) {
  const usersSelectedUsers = await prisma.seasonAward.findMany({
    select: {
      user: {
        select: {
          email: true,
          person: {
            select: {
              name: true,
              city: {
                select: {
                  name: true
                }
              },
              state: {
                select: {
                  name: true
                }
              }
            }
          }
        }
      }
    },
    where: {
      AND: [
        {
          user: {
            person: {
              AND: [
                {
                  OR: [
                    { stateId: state },
                    {
                      city: {
                        stateId: state
                      }
                    }
                  ]
                },
                {
                  cityId: city,
                  gender: gender
                }
              ]
            }
          }
        }
      ]
    }
  })

  return usersSelectedUsers.map((item: any) => ({
    state: item.user.person?.city?.name ?? null,
    city: item.user.person?.state?.name ?? null,
    email: item.user.email,
    name: item.user.person?.name ?? null
  }))
}

export async function addUser(formData: User & { person: Person }) {
  return await prisma.user
    .create({
      data: {
        email: formData.email,
        password: await hashPass(formData.password),
        role: {
          connect: {
            id: formData.roleId
          }
        },
        status: 'VERIFIED',
        person: {
          create: formData.person
        }
      }
    })
    .then((user) => {
      revalidatePath('/administracao/users')
      return success(
        `Sucesso ao cadastrar!`,
        `Usuário ${user.email} cadastrado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao cadastrar o usuário!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function updateUser(
  formData: z.infer<typeof userValidation> & User
) {
  let data

  const session = await getServerSession(authOptions)

  if (session?.user.role.code !== 'admin')
    return error(`Erro ao atualizar o usuário!`, `Permissão negada!`)

  data = {
    id: formData.id,
    email: formData.email,
    verified: formData.verified,
    status: formData.status,
    profileImgUrl: formData.profileImgUrl,
    role: {
      connect: {
        id: formData.roleId
      }
    },
    person: {
      update: {
        data: formData.person
      }
    }
  }

  if (formData.password) {
    data = {
      ...data,
      password: await hashPass(formData.password)
    }
  }

  return await prisma.user
    .update({
      data: data,
      where: {
        id: formData.id
      }
    })
    .then((user) => {
      revalidatePath('/administracao/users')
      return success(
        `Sucesso ao atualizar!`,
        `Usuário ${user.email} atualizado com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao atualizar o usuário!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function deleteUser(id: string) {
  return await prisma.user
    .delete({
      where: {
        id: id
      }
    })
    .then((data) => {
      revalidatePath('/administracao/users')
      return success(
        `Sucesso ao deletar o usuário!`,
        `Usuário ${data.email} excluído com sucesso!`
      )
    })
    .catch((reason) => {
      return error(
        `Erro ao deletar o usuário!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })
}

export async function getUsersOptions(search = '') {
  const options = await prisma.user
    .findMany({
      orderBy: { email: 'asc' },
      where: {
        email: { contains: search, mode: 'insensitive' }
      },
      take: 10
    })
    .then((users) =>
      users.map((item) => ({ value: item.id, label: item.email }))
    )

  return options
}

export async function registerUser(userPerson: UserPerson) {
  const email = userPerson.email.trim().toLowerCase()
  const person = await prisma.person.create({
    data: {
      name: userPerson.name,
      cpf: userPerson.cpf,
      telephone: userPerson.telephone,
      cnh: userPerson.cnh,
      cnhUrl: userPerson.cnhUrl,
      cityId: userPerson.cityId,
      stateId: userPerson.stateId,
      user: {
        create: {
          email,
          password: await hashPass(userPerson.password),
          status: 'PENDING',
          deviceId: null,
          role: {
            connect: {
              code: 'user'
            }
          }
        }
      }
    }
  })
  const createdUser = await prisma.user.findUnique({
    where: {
      email: email
    }
  })

  if (createdUser) {
    const generatedToken = generateToken(createdUser.id)
    await prisma.token.create({
      data: {
        userId: createdUser?.id,
        token: generatedToken,
        revoked: false
      }
    })
    //Send Mail to user
    const emailHtml = render(
      ConfirmationEmail({ name: person.name, token: generatedToken })
    )

    Mail.to = createdUser.email
    Mail.subject = '[PILOTE SEGURO] Ative sua conta'
    Mail.message = emailHtml

    Mail.sendMail()
  }

  const result = {
    email: createdUser?.email,
    createdAt: createdUser?.createdAt,
    updatedAt: createdUser?.updatedAt,
    status: createdUser?.status
  }
  return result
}

export async function activateUser(id: string) {
  await prisma.user.update({
    where: {
      id
    },
    data: {
      status: 'HOMOLOGATION_PENDING'
    }
  })
}

export async function homologateUser(id: string) {
  await prisma.user.update({
    where: {
      id
    },
    data: {
      status: 'VERIFIED',
      verified: true
    }
  })
}

export async function addUserValidationLog(
  userId: string,
  validatorId: string,
  message: string
) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    include: { person: true }
  })
  if (user) {
    //update status
    await prisma.user.update({
      where: {
        id: user.id
      },
      data: {
        status: 'HOMOLOGATION_REPROVED'
      }
    })
    //create validation log
    await prisma.validationLog.create({
      data: {
        userId,
        validatorId,
        message
      }
    })

    //Send Mail to user
    const emailHtml = render(
      UnapprovedUserEmail({ name: user.person.name, message })
    )

    Mail.to = user.email
    Mail.subject =
      '[PILOTE SEGURO] O seu cadastro no Pilote Seguro não foi homologado'
    Mail.message = emailHtml

    Mail.sendMail()
  }
}

export async function generateCode(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    include: { person: true }
  })

  if (!user) return null

  const generatedCode = getRandomNumber(6)

  //revoke previous codes
  await prisma.code.updateMany({
    data: {
      revoked: true
    },
    where: {
      userId: user.id
    }
  })
  //create new code
  let currentTime = new Date().getTime()
  let expireTime = new Date(currentTime + 2 * 60 * 60 * 1000)
  await prisma.code.create({
    data: {
      code: generatedCode,
      expireAt: expireTime,
      revoked: false,
      userId: user.id
    }
  })

  //Send Mail to user
  const emailHtml = render(
    UserForgotPasswordEmail({ name: user.person.name, code: generatedCode })
  )

  Mail.to = user.email
  Mail.subject = '[PILOTE SEGURO] Seu código para alterar sua senha'
  Mail.message = emailHtml

  Mail.sendMail()

  return generatedCode
}

export async function verifyCodeAndUpdatePassword(
  code: string,
  email: string,
  newPassword: string
) {
  const user = await getUserByEmail(email)

  if (!user) {
    return {
      error: {
        message: 'Inexistent Email!'
      }
    }
  }

  const validCode = await prisma.code.findFirst({
    where: {
      code,
      userId: user.id,
      revoked: false
    }
  })
  if (!validCode) {
    return {
      error: {
        message: 'Invalid code!'
      }
    }
  }

  if (new Date() > validCode.expireAt) {
    return {
      error: {
        message: 'Expired code!'
      }
    }
  }

  //update password
  await prisma.user.update({
    data: {
      password: await hashPass(newPassword)
    },
    where: {
      id: user.id
    }
  })

  //revoke code
  await prisma.code.update({
    data: {
      revoked: true
    },
    where: {
      id: validCode.id
    }
  })

  return {
    success: {
      valid: true
    }
  }
}

export async function enrolUser(userId: string, cityId: string) {
  let enrollment: any = null

  const finishTime = new Date(2024, 3, 26, 12, 0)
  const time = new Date()

  if (time.getTime() > finishTime.getTime()) {
    return {
      msg: 'As inscrições encerraram no dia 26/04/2024 às 12:00.',
      code: 'NOT_ACTIVE_NOTICE',
      position: 0,
      total: 0
    }
  }

  const result = await prisma
    .$transaction(async (tx) => {
      const activeNotice = await tx.notice.findFirst({
        where: {
          active: true
        }
      })
      if (activeNotice) {
        const enrollmentUser = await tx.enrollment.findFirst({
          where: {
            userId,
            noticeId: activeNotice.id
          }
        })
        if (!enrollmentUser) {
          const enrollments = await tx.enrollment.count({
            where: {
              cityId,
              noticeId: activeNotice.id
            }
          })
          //get number of vacancies by city
          const vacancies = await tx.vacancy.findFirst({
            where: {
              cityId,
              noticeId: activeNotice.id
            }
          })
          if (vacancies) {
            const substituteVacancies = Math.round(vacancies.vacancies * 0.2)
            if (enrollments >= vacancies.vacancies + substituteVacancies) {
              enrollment = {
                msg: 'Vagas esgotadas!',
                code: 'NOT_VACANCY',
                position: 0,
                total: vacancies.vacancies
              }
            } else {
              await tx.enrollment.create({
                data: {
                  userId,
                  cityId,
                  code: `${enrollments + 1}/${vacancies.vacancies}`,
                  noticeId: activeNotice.id
                }
              })
              if (enrollments + 1 <= vacancies.vacancies) {
                enrollment = {
                  msg: 'Inscrição realizada com sucesso!',
                  code: 'SUCCESS',
                  position: enrollments + 1,
                  total: vacancies.vacancies
                }
              } else {
                enrollment = {
                  msg: 'Inscrição realizada com sucesso!',
                  code: 'SUCCESS_SUPLENT',
                  position: enrollments + 1,
                  total: vacancies.vacancies
                }
              }
            }
          } else {
            enrollment = {
              msg: 'Cidade não contemplada!',
              code: 'NOT_VACANCY_REGISTER',
              position: 0,
              total: 0
            }
          }
        } else {
          const codes = enrollmentUser.code.split('/')
          enrollment = {
            msg: 'Usuário já inscrito!',
            code: 'USER_ENROLLED',
            position: Number(codes[0]),
            total: Number(codes[1])
          }
        }
      } else {
        enrollment = {
          msg: 'Não há editais ativos',
          code: 'NOT_ACTIVE_NOTICE',
          position: 0,
          total: 0
        }
      }
    })
    .then(() => {
      return enrollment
    })
    .catch((reason) => {
      return error(
        `Erro ao gerar a inscrição!`,
        `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`
      )
    })

  return result
}

export async function isUserFinalizedCourse(userId: string) {
  let finalized

  // count total number of topics
  const topics = await prisma.topic.count()
  const progress = await prisma.progress.count({
    where: {
      userId,
      finished: true
    }
  })

  if (topics != progress) {
    finalized = false
  } else {
    const scores = await prisma.deprecatedScore.count({
      where: {
        userId
      }
    })
    if (scores < 30) {
      finalized = false
    } else {
      finalized = true
    }
  }

  return finalized
}

export async function getTopicLikeByUser(userId: string, topicId: string) {
  return await prisma.like.findFirst({
    where: {
      userId,
      topicId
    }
  })
}

export async function getCommentLikeByUser(userId: string, commentId: string) {
  return await prisma.like.findFirst({
    where: {
      userId,
      commentId
    }
  })
}

export async function createTopicUserLike(
  userId: string,
  topicId: string,
  likeType: LikeType
) {
  return await prisma.like.create({
    data: {
      userId,
      topicId,
      likeType
    }
  })
}

export async function createCommentUserLike(
  userId: string,
  commentId: string,
  likeType: LikeType
) {
  return await prisma.like.create({
    data: {
      userId,
      commentId,
      likeType
    }
  })
}

export async function removeTopicUserLike(likeId: string) {
  await prisma.like.delete({
    where: {
      id: likeId
    }
  })

  return {
    sucess: true
  }
}

export async function removeCommentUserLike(commentId: string) {
  await prisma.like.delete({
    where: {
      id: commentId
    }
  })

  return {
    sucess: true
  }
}

export async function addComment(
  userId: string,
  comment: string,
  topicId: string,
  parentId: string
) {
  return await prisma.comment.create({
    data: {
      userId,
      comment,
      topicId,
      parentId
    }
  })
}

export async function countTopicLikes(topicId: string) {
  const likeCountsRaw = await prisma.like.groupBy({
    by: ['likeType'],
    where: {
      topicId
    },
    _count: {
      likeType: true
    }
  })

  //return likeCountsRaw;
  const likeCounts = Object.fromEntries(
    likeCountsRaw.map(({ likeType, _count }) => [likeType, _count.likeType])
  )
  return likeCounts
}

export async function countCommentLikes(commentId: string) {
  const likeCountsRaw = await prisma.like.groupBy({
    by: ['likeType'],
    where: {
      commentId
    },
    _count: {
      likeType: true
    }
  })

  //return likeCountsRaw;
  const likeCounts = Object.fromEntries(
    likeCountsRaw.map(({ likeType, _count }) => [likeType, _count.likeType])
  )
  return likeCounts
}

export async function getCommentsByTopic(topicId: string) {
  return await prisma.comment.findMany({
    where: {
      topicId
    },
    include: {
      user: true
    }
  })
}

// export async function getLikesAndCommentsByTopic(topicId: string){
//   return await prisma.topic.findMany({
//     where:{
//       id: topicId
//     },
//     include:{
//       likes: true,
//       comments: true,
//     }
//   })
// }
export async function getLikesAndCommentsByTopic(topicId: string) {
  return await prisma.topic.findMany({
    where: {
      id: topicId
    },
    include: {
      likes: true,
      comments: {
        where: { parentId: null }, // Buscar apenas comentários pais
        include: {
          likes: true,
          user: {
            include: {
              person: {
                include: {
                  city: true,
                  state: true
                }
              }
            }
          },
          replies: {
            // Incluir os comentários filhos
            include: {
              likes: true,
              user: {
                include: {
                  person: {
                    include: {
                      city: true,
                      state: true
                    }
                  }
                }
              },
              replies: true // Caso queira carregar os netos também
            }
          }
        }
      }
    }
  })
}

export async function addAnswer(userId: string, choiceId: string) {
  return await prisma.answer.create({
    data: {
      userId,
      choiceId
    }
  })
}

export async function getTotalUserScore(userId: string) {
  const userScores = await prisma.userScore.findMany({
    where: { userId },
    include: {
      scoreType: true // Inclui os dados da tabela ScoreType
    }
  })

  // Somando os pontos do campo "score" dentro de ScoreType
  const totalScore = userScores.reduce(
    (acc, userScore) => acc + (userScore.scoreType?.score || 0),
    0
  )

  return totalScore
}

export async function getTotalUserLikeScore(userId: string) {
  const totalScore = await prisma.like.count({
    where: {
      userId
    }
  })

  return totalScore
}

export async function getTotalUserSharedTopics(userId: string) {
  const totalScore = await prisma.sharedTopic.count({
    where: {
      userId
    }
  })

  return totalScore
}

export async function getTotalUserCommentTopics(userId: string) {
  const totalScore = await prisma.comment.count({
    where: {
      userId
    }
  })

  return totalScore
}

export async function getDriverUserLevel(userId: string) {
  const userScores = await prisma.userScore.findMany({
    where: {
      userId
    },
    select: {
      scoreType: {
        select: { score: true }
      }
    }
  })

  let totalScore = 0
  if (userScores && userScores.length > 0)
    totalScore = userScores.reduce(
      (acc, score) => acc + score.scoreType.score,
      0
    )

  const driverLevel = await prisma.driverUserLevel.findFirst({
    where: {
      points: { lte: totalScore } // Retorna os níveis onde o valor é menor ou igual ao passado
    },
    orderBy: {
      points: 'desc' // Ordena em ordem decrescente para pegar o maior valor compatível
    }
  })

  return { totalScore: totalScore, driverLevel: driverLevel?.name ?? 'Básico' }
}

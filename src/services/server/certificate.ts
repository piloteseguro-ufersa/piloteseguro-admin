'use server'

import { prisma } from '@/lib/prisma'
import { S3_BUCKET_NAME, s3 } from '@/lib/s3'
import Mail from '@/services/server/mail'
import { PutObjectCommand, PutObjectCommandInput } from '@aws-sdk/client-s3'
import { render } from '@react-email/render'
import puppeteer from 'puppeteer'
import UserCertificate from '../../../emails/user-certificate'
import UserCertificateEmail from '../../../emails/user-certificate-mail'
import { getActiveCourse } from './course'
import { getEndOfDay, getStartOfDay } from './usuarios'
const path = require('path')
const fs = require('fs')

async function generatePDFFromHTML(htmlContent: any) {
  const browser = await puppeteer.launch()
  const page = await browser.newPage()

  // Configure a página com o conteúdo HTML
  await page.setContent(htmlContent)

  // Gere o PDF
  const pdf = await page.pdf({
    format: 'A4',
    printBackground: true,
    landscape: true
  })

  // Feche o navegador
  await browser.close()

  return pdf
}

export async function isQualifiedUser(userId: string) {
  const progress = await prisma.deprecatedScore.findMany({
    where: {
      userId
    }
  })
  if (progress.length > 0) {
    const somaDosScores = progress.reduce((acumulador, currentValue) => {
      return acumulador + currentValue.score
    }, 0)
    if (somaDosScores > 150) {
      return true
    } else {
      return false
    }
  } else {
    return false
  }
}

export async function sendCertificate(userId: string, cpf: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    include: { person: true }
  })
  if (user) {
    const userCertificate = await prisma.certificate.findFirst({
      where: {
        userId: user.id
      }
    })

    const activeCourse = await getActiveCourse()
    let certificateUrl = ''

    if (!userCertificate) {
      const filename = `certificates/${user.id}-${activeCourse?.id}x.pdf`
      certificateUrl = `https://piloteseguro-prod.s3.amazonaws.com/${filename}`
      const certificate = await prisma.certificate.create({
        data: {
          userId: user.id,
          certificateUrl
        }
      })

      //generate certificate
      const certificateHtml = render(
        UserCertificate({
          name: user.person.name,
          cpf,
          validationCode: certificate.validationCode
        })
      )

      const certificatePdf = await generatePDFFromHTML(certificateHtml)

      //upload certificate to s3
      const input = {
        Bucket: S3_BUCKET_NAME,
        Key: filename,
        Body: certificatePdf,
        ContentLength: certificatePdf.length,
        ACL: 'public-read'
      } as PutObjectCommandInput

      await s3.send(new PutObjectCommand(input))
    } else {
      certificateUrl = userCertificate.certificateUrl
    }

    const certificateMailContent = render(
      UserCertificateEmail({ name: user.person.name, url: certificateUrl })
    )

    Mail.to = user.email
    Mail.subject = '[PILOTE SEGURO] Seu Certificado de Conclusão!'
    Mail.message = certificateMailContent

    Mail.sendMail()
  }
}

export async function generateCertificate(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    include: { person: true }
  })
  if (user) {
    const userCertificate = await prisma.certificate.findFirst({
      where: {
        userId: user.id
      }
    })

    //delete userCertificate from db
    if (userCertificate)
      await prisma.certificate.delete({
        where: {
          id: userCertificate.id
        }
      })

    let certificateUrl = ''

    const filename = `certificates/${user.id}.pdf`
    certificateUrl = `https://piloteseguro-prod.s3.amazonaws.com/${filename}`
    const certificate = await prisma.certificate.create({
      data: {
        userId: user.id,
        certificateUrl
      }
    })

    //generate certificate
    let cpf
    if (user.person.cpf) cpf = user.person.cpf
    const certificateHtml = render(
      UserCertificate({
        name: user.person.name,
        cpf,
        validationCode: certificate.validationCode
      })
    )

    const certificatePdf = await generatePDFFromHTML(certificateHtml)

    //upload certificate to s3
    const input = {
      Bucket: S3_BUCKET_NAME,
      Key: filename,
      Body: certificatePdf,
      ContentLength: certificatePdf.length,
      ACL: 'public-read'
    } as PutObjectCommandInput

    await s3.send(new PutObjectCommand(input))

    const certificateMailContent = render(
      UserCertificateEmail({ name: user.person.name, url: certificateUrl })
    )

    Mail.to = user.email
    Mail.subject = '[PILOTE SEGURO] Seu Certificado de Conclusão!'
    Mail.message = certificateMailContent

    Mail.sendMail()
  }
}

export async function getCertificate(userId: string) {
  const userCertificate = await prisma.certificate.findFirst({
    where: {
      userId
    }
  })
  return userCertificate
}

export async function countCertificates(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  return await prisma.certificate.aggregate({
    _count: true,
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
    }
  })
}

export async function validateCertificate(code: string) {
  return await prisma.certificate.findFirst({
    where: {
      validationCode: code
    }
  })
}

export async function getUsersWithCertificates(
  state?: string,
  city?: string,
  gender?: string,
  start?: any,
  end?: any
) {
  const usersCertificate = await prisma.certificate.findMany({
    select: {
      createdAt: true,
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
        ...(start || end
          ? [
              {
                createdAt: {
                  ...(start && { gte: await getStartOfDay(start) }),
                  ...(end && { lte: await getEndOfDay(end) })
                }
              }
            ]
          : []),
        {
          userId: {
            // Add this condition to exclude the specific userId
            not: 'clsytl5f005081u3tktk5ar5u'
          }
        },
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

  console.log(usersCertificate)

  return usersCertificate.map((item: any) => ({
    state: item.user.person?.city?.name ?? null,
    city: item.user.person?.state?.name ?? null,
    email: item.user.email,
    name: item.user.person?.name ?? null
  }))
}

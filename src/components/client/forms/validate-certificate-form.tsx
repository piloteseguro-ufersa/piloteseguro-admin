'use client'

import { FlexCol } from '../flex'
import { Form } from '../ui/form'
import { Fields } from './create-form'
import { Field } from './field'
import { FormActions } from './form-actions'
import { FormRow } from './form-row'
import { ValidateCertificateButton } from './validate-certificate-button'
import { validateCertificate } from '@/services/server/certificate'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import * as z from 'zod'

export const fields: Fields = [
  [
    {
      type: 'string',
      label: 'Código de validação',
      field: 'code',
      focus: true
    }
  ]
]

export const validationSchema = z.object({
  code: z.string({ required_error: 'Informe o código de validação.' })
})

export function ValidateCertificateForm({
  callbackUrl
}: {
  callbackUrl: string
}) {
  const router = useRouter()

  const [valid, setValid] = useState(false)
  const [showValidateMsg, setShowValidateMsg] = useState(false)
  const [certificate, setCertificate] = useState<any>({})
  const form = useForm<FieldValues>({
    resolver: zodResolver(validationSchema)
  })

  async function onSubmit(values: FieldValues) {
    setShowValidateMsg(false)
    const certificate = await validateCertificate(values.code)
    if (!certificate) {
      setShowValidateMsg(true)
      setValid(false)
    } else {
      setCertificate(certificate)
      setShowValidateMsg(true)
      setValid(true)
    }
  }

  return (
    <div className="w-[600px]">
      {showValidateMsg ? (
        <div>
          {!valid ? (
            <div className="flex items-center justify-center">
              <p className="mb-4 text-center text-2xl text-red-600">
                Infelizmente o certificado não pode ser validado
              </p>
            </div>
          ) : (
            <div className="items-center justify-center">
              <p className="mb-4 text-center text-2xl">
                <span className="mr-2 text-green-600">&#10003;</span>
                Certificado válido
              </p>
              <p className="mb-4 text-center">
                {`Esse certificado foi emitido no dia ${certificate.createdAt.toLocaleDateString(
                  'pt-BR'
                )}`}
              </p>
            </div>
          )}
        </div>
      ) : null}

      <Form {...form}>
        <FlexCol>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
            {fields.map((group, idx) => (
              <FormRow key={idx}>
                {Object.values(group).map((item, idx) => (
                  <Field
                    id=""
                    key={idx}
                    control={form.control}
                    form={form}
                    formField={item}
                  />
                ))}
              </FormRow>
            ))}

            <FormActions className="justify-end">
              <ValidateCertificateButton />
            </FormActions>
          </form>
        </FlexCol>
      </Form>
    </div>
  )
}

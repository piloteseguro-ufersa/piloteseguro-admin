'use client'

import { FlexCol } from '../flex'
import { Form } from '../ui/form'
import { Fields } from './create-form'
import { Field } from './field'
import { FormActions } from './form-actions'
import { FormRow } from './form-row'
import { SignInButton } from './signin-button'
import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import * as z from 'zod'

export const fields: Fields = [
  [
    {
      type: 'string',
      label: 'E-mail',
      field: 'email',
      focus: true
    }
  ],
  [
    {
      type: 'password',
      label: 'Senha',
      field: 'password'
    }
  ]
]

export const validationSchema = z.object({
  email: z
    .string({ required_error: 'Informe seu e-mail.' })
    .email({ message: 'E-mail inválido.' }),
  password: z.string({ required_error: 'Informe uma senha.' })
})

export function SignInForm({ callbackUrl }: { callbackUrl: string }) {
  const router = useRouter()

  const [authError, setAuthError] = useState(false)
  const form = useForm<FieldValues>({
    resolver: zodResolver(validationSchema)
  })

  async function onSubmit(values: FieldValues) {
    const res = await signIn('credentials', {
      redirect: false,
      email: values.email,
      password: values.password,
      callbackUrl: '/'
    })

    if (res?.error) {
      setAuthError(true)
    } else {
      router.push(callbackUrl + '#')
      router.refresh()
    }
  }

  return (
    <>
      {authError ? (
        <div className="itens-center flex justify-center">
          <span className="text-red-600">Credenciais inválidas!</span>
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
              <SignInButton />
            </FormActions>
          </form>
        </FlexCol>
      </Form>
    </>
  )
}

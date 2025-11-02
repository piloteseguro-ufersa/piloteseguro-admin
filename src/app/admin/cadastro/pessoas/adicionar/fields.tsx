import { Fields } from '@/components/client/forms/create-form'
import { z } from 'zod'

export const validationSchema = z.object({
  name: z
    .string({ required_error: 'Campo obrigatório.' })
    .min(3, { message: 'Tamanho insuficiente.' })
    .max(255),
  cpf: z
    .string({ required_error: 'Campo obrigatório.' })
    .min(11, { message: 'Tamanho insuficiente.' })
    .max(11, { message: 'Tamanho inválido.' }),
  telephone: z
    .string({ required_error: 'Campo obrigatório.' })
    .min(9, { message: 'Campo obrigatório.' })
})

export const fields: Fields = [
  [
    {
      type: 'string',
      label: 'Nome',
      field: 'name',
      focus: true
    }
  ],
  [
    {
      type: 'string',
      label: 'CPF',
      field: 'cpf'
    },
    {
      type: 'string',
      label: 'Telefone',
      field: 'telephone'
    }
  ]
]

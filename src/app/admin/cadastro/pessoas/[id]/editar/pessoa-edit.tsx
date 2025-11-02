'use client'

import { fields, validationSchema } from '../../adicionar/fields'
import { EditForm } from '@/components/client/forms/edit-form'
import { updatePessoa } from '@/services/server/pessoas'
import { Person } from '@prisma/client'

export async function PessoaEdit({ data }: { data: Person | null }) {
  return (
    <EditForm
      data={data}
      fields={fields}
      updateHandler={updatePessoa}
      validation={validationSchema}
    />
  )
}

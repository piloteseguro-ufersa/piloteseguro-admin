'use client'

import { fields, validationSchema } from './fields'
import { CreateForm } from '@/components/client/forms/create-form'
import { PageContent } from '@/components/server/page-content'
import { addPessoa } from '@/services/server/pessoas'

export default async function PessoaAddPage() {
  return (
    <PageContent title="Nova Pessoa" description="">
      <CreateForm
        validation={validationSchema}
        fields={fields}
        createHandler={addPessoa}
      ></CreateForm>
    </PageContent>
  )
}

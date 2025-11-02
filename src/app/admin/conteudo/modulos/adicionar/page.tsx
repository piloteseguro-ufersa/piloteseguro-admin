'use client'

import { fields, moduleValidation } from '../columns'
import { CreateForm } from '@/components/client/forms/create-form'
import { PageContent } from '@/components/server/page-content'
import { addModule } from '@/services/server/module'

export default async function CursoAddPage() {
  return (
    <PageContent title="Novo Módulo" description="">
      <CreateForm
        validation={moduleValidation}
        fields={fields}
        createHandler={addModule}
      ></CreateForm>
    </PageContent>
  )
}

'use client'

import { fields, userValidation } from '../columns'
import { CreateForm } from '@/components/client/forms/create-form'
import { PageContent } from '@/components/server/page-content'
import { addUser } from '@/services/server/usuarios'

export default async function UsuarioAddPage() {
  return (
    <PageContent title="Novo Usuário" description="">
      <CreateForm
        validation={userValidation}
        sections={fields}
        createHandler={addUser}
      ></CreateForm>
    </PageContent>
  )
}

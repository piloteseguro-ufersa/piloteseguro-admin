import { fields, userValidation } from '../../columns'
import { EditForm } from '@/components/client/forms/edit-form'
import { PageContent } from '@/components/server/page-content'
import { getUser, updateUser } from '@/services/server/usuarios'

export default async function UserEditPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const user = await getUser(id)

  if (!user) return <></>

  return (
    <PageContent title="Editar Usuário" description="">
      <EditForm
        data={user}
        sections={fields}
        updateHandler={updateUser}
        validation={userValidation}
      />
    </PageContent>
  )
}

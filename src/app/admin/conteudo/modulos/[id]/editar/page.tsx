import { editFields, moduleValidation } from '../../columns'
import { EditForm } from '@/components/client/forms/edit-form'
import { PageContent } from '@/components/server/page-content'
import { getModule, updateModule } from '@/services/server/module'

export default async function UserEditPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const moduleData = await getModule(id)

  if (!moduleData) return <></>

  return (
    <PageContent title="Editar Módulo" description="">
      <EditForm
        data={moduleData}
        sections={editFields}
        updateHandler={updateModule}
        validation={moduleValidation}
      />
    </PageContent>
  )
}

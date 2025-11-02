import { editFields, noticeValidation } from '../../columns'
import { EditForm } from '@/components/client/forms/edit-form'
import { PageContent } from '@/components/server/page-content'
import { getNotice, updateNotice } from '@/services/server/notice'

export default async function UserEditPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const notice = await getNotice(id)

  if (!notice) return <></>

  return (
    <PageContent title="Editar Edital" description="">
      <EditForm
        data={notice}
        sections={editFields}
        updateHandler={updateNotice}
        validation={noticeValidation}
      />
    </PageContent>
  )
}

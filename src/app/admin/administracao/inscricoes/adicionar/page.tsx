import { addFields, noticeValidation } from '../columns'
import { CreateForm } from '@/components/client/forms/create-form'
import { PageContent } from '@/components/server/page-content'
import { addNotice } from '@/services/server/notice'

export default async function CursoAddPage() {
  return (
    <PageContent title="Novo Edital" description="">
      <CreateForm
        validation={noticeValidation}
        fields={addFields}
        createHandler={addNotice}
      ></CreateForm>
    </PageContent>
  )
}

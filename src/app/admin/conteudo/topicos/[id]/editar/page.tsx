import { fields, topicValidation } from '../../columns'
import { EditForm } from '@/components/client/forms/edit-form'
import { PageContent } from '@/components/server/page-content'
import { getTopic, updateTopic } from '@/services/server/topic'

export default async function UserEditPage({
  params: { id },
  searchParams
}: {
  params: { id: string }
  searchParams: { [key: string]: string }
}) {
  const topic = await getTopic(id)

  if (!topic) return <></>

  return (
    <PageContent title="Editar Tópico" description="">
      <EditForm
        data={topic}
        sections={fields}
        updateHandler={updateTopic}
        activeTab={searchParams.tab}
        validation={topicValidation}
      />
    </PageContent>
  )
}

import { ResourceView } from '@/components/client/resource-view'
import { PageContent } from '@/components/server/page-content'
import { TLabelValue, formatDateTime } from '@/lib/utils'
import { getTopic } from '@/services/server/topic'

export default async function PessoaViewPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const topic = await getTopic(id)

  const data: TLabelValue[] = [
    {
      label: 'Ordem',
      value: topic?.order.toString()
    },
    {
      label: 'Title',
      value: topic?.title
    },
    {
      label: 'Curso',
      value: topic?.module.course.name
    },
    {
      label: 'Módulo',
      value: topic?.module.title
    },
    {
      label: 'Status',
      value: topic?.status === 'DRAFT' ? 'Rascunho' : 'Publicado'
    },
    {
      label: 'Criado em',
      value: formatDateTime(topic?.createdAt?.toISOString())
    }
  ]

  return (
    <PageContent title="Dados do Tópico" description="">
      <ResourceView data={data} />
    </PageContent>
  )
}

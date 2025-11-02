import { ResourceView } from '@/components/client/resource-view'
import { PageContent } from '@/components/server/page-content'
import { TLabelValue, formatDateTime } from '@/lib/utils'
import { getCourse } from '@/services/server/course'

export default async function PessoaViewPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const course = await getCourse(id)

  const data: TLabelValue[] = [
    {
      label: 'Nome',
      value: course?.name
    },
    {
      label: 'Ativo',
      value: course?.active
    },
    {
      label: 'Início',
      value: formatDateTime(course?.startDate?.toISOString())
    }
  ]

  return (
    <PageContent title="Dados do Curso" description="">
      <ResourceView data={data} />
    </PageContent>
  )
}

import { ResourceView } from '@/components/client/resource-view'
import { PageContent } from '@/components/server/page-content'
import { TLabelValue, formatDateTime } from '@/lib/utils'
import { getModule } from '@/services/server/module'

export default async function PessoaViewPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const moduleData = await getModule(id)

  const data: TLabelValue[] = [
    {
      label: 'Title',
      value: moduleData?.title
    },
    {
      label: 'Ativo',
      value: moduleData?.status
    },
    {
      label: 'Criado em',
      value: formatDateTime(moduleData?.createdAt?.toISOString())
    }
  ]

  return (
    <PageContent title="Dados do Módulo" description="">
      <ResourceView data={data} />
    </PageContent>
  )
}

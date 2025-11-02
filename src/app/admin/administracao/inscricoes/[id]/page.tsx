import { ResourceView } from '@/components/client/resource-view'
import { PageContent } from '@/components/server/page-content'
import { TLabelValue, formatDateTime } from '@/lib/utils'
import { getNotice } from '@/services/server/notice'

export default async function PessoaViewPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const notice = await getNotice(id)

  const data: TLabelValue[] = [
    {
      label: 'Título',
      value: notice?.title
    },
    {
      label: 'URL',
      value: notice?.noticeUrl
    },
    {
      label: 'Início',
      value: formatDateTime(notice?.startAt?.toISOString())
    },
    {
      label: 'Ativo',
      value: notice?.active
    }
  ]

  return (
    <PageContent title="Dados do Edital" description="">
      <ResourceView data={data} />
    </PageContent>
  )
}

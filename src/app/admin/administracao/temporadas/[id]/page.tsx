import { ResourceView } from '@/components/client/resource-view'
import { PageContent } from '@/components/server/page-content'
import { formatDate } from '@/lib/utils'
import { getSeasonById } from '@/services/server/season'

export default async function TemporadaViewPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const temporada = await getSeasonById(id)
  const data = [
    {
      label: 'Curso',
      value: `${temporada?.course.name}`
    },
    {
      label: 'Início',
      value: temporada ? formatDate(temporada.startDate.toString()) : ''
    },
    {
      label: 'Fim',
      value: temporada ? formatDate(temporada.endDate.toString()) : ''
    }
  ]

  return (
    <PageContent title="Dados da Temporada" description="">
      <ResourceView data={data} />
    </PageContent>
  )
}

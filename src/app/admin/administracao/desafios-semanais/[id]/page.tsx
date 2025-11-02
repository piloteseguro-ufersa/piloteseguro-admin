import { ResourceView } from '@/components/client/resource-view'
import { PageContent } from '@/components/server/page-content'
import { formatDate } from '@/lib/utils'
import { getWeekChallengesById } from '@/services/server/challenge'

export default async function WeeklyChallengeViewPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const weeklyChallenge = await getWeekChallengesById(id)
  if (!weeklyChallenge) return <></>

  const data = [
    {
      label: 'Início',
      //@ts-ignore
      value: formatDate(weeklyChallenge.startAt)
    },
    {
      label: 'Fim',
      //@ts-ignore
      value: formatDate(weeklyChallenge.endAt)
    }
  ]

  return (
    <PageContent title="Dados do Desafio Semanal" description="">
      <ResourceView data={data} />
    </PageContent>
  )
}

import { ResourceView } from '@/components/client/resource-view'
import { PageContent } from '@/components/server/page-content'
import { formatDate } from '@/lib/utils'
import { getChallengeById } from '@/services/server/challenge'

export default async function ChallengeViewPage({
  params: { challengeId }
}: {
  params: { challengeId: string }
}) {
  const desafio = await getChallengeById(challengeId)
  if (!desafio) return <></>

  const data = [
    {
      label: 'Período',

      value:
        //@ts-ignore
        formatDate(desafio.weeklyChallenge.startAt) +
        ' - ' +
        //@ts-ignore
        formatDate(desafio.weeklyChallenge.endAt)
    },
    {
      label: 'Nome',
      value:
        desafio.scoreType.name.replace(/_/g, ' ') +
        ' - ' +
        desafio.scoreType.score +
        'pts'
    },
    {
      label: 'URL',
      value: desafio.link
    }
  ]
  return (
    <PageContent title="Dados do Desafio" description="">
      <ResourceView data={data} />
    </PageContent>
  )
}

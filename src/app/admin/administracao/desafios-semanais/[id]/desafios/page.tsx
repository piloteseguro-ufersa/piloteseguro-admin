import { columnsChallenges } from '@/app/admin/administracao/desafios-semanais/columns'
import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { formatDate } from '@/lib/utils'
import { getWeekChallengesById } from '@/services/server/challenge'

export default async function ChallengePage({
  params: { id }
}: {
  params: { id: string }
}) {
  const desafioSemanal = await getWeekChallengesById(id)
  if (!desafioSemanal?.challenges) return <></>

  const title = `Adicionar novo desafio ao período de ${formatDate(
    //@ts-ignore
    desafioSemanal.startAt
    //@ts-ignore
  )} - ${formatDate(desafioSemanal.endAt)}`

  return (
    <PageContent title={title}>
      <DataTable columns={columnsChallenges} data={desafioSemanal.challenges} />
    </PageContent>
  )
}

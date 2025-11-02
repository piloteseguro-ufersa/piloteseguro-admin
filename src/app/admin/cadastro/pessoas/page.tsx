import { columns } from './columns'
import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { getPessoas } from '@/services/server/pessoas'

export default async function PessoasPage() {
  const pessoas = await getPessoas()

  return (
    <PageContent title="Pessoas">
      <DataTable columns={columns} data={pessoas} />
    </PageContent>
  )
}

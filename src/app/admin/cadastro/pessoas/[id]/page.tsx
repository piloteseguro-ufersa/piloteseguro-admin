import { ResourceView } from '@/components/client/resource-view'
import { PageContent } from '@/components/server/page-content'
import { TLabelValue, formatDateTime } from '@/lib/utils'
import { getPessoa } from '@/services/server/pessoas'

export default async function PessoaViewPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const pessoa = await getPessoa(id)

  const data: TLabelValue[] = [
    {
      label: 'Nome',
      value: pessoa?.name
    },
    {
      label: 'CPF',
      value: pessoa?.cpf
    },
    {
      label: 'Telefone',
      value: pessoa?.telephone
    },
    {
      label: 'Criação',
      value: formatDateTime(pessoa?.createdAt?.toISOString())
    }
  ]

  return (
    <PageContent title="Exibir Pessoa" description="">
      <ResourceView data={data} />
    </PageContent>
  )
}

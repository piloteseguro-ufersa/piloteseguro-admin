import { ResourceView } from '@/components/client/resource-view'
import { PageContent } from '@/components/server/page-content'
import { TLabelValue, formatDateTime } from '@/lib/utils'
import { getUser } from '@/services/server/usuarios'

export default async function PessoaViewPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const user = await getUser(id)

  const data: TLabelValue[] = [
    {
      label: 'Nome',
      value: user?.person.name
    },
    {
      label: 'CPF',
      value: user?.person.cpf
    },
    {
      label: 'Telefone',
      value: user?.person.telephone
    },
    {
      label: 'CNH',
      value: user?.person.cnh
    },
    {
      label: 'E-mail',
      value: user?.email
    },
    {
      label: 'Status',
      value: user?.status
    },
    {
      label: 'Verificado?',
      value: user?.verified
    },
    {
      label: 'Criação',
      value: formatDateTime(user?.createdAt?.toISOString())
    }
  ]

  return (
    <PageContent title="Exibir Usuário" description="">
      <ResourceView data={data} />
    </PageContent>
  )
}

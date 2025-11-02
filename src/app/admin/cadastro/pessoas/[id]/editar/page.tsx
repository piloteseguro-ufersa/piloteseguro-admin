import { PessoaEdit } from './pessoa-edit'
import { PageContent } from '@/components/server/page-content'
import { getPessoa } from '@/services/server/pessoas'

export default async function PessoaEditPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const pessoa = await getPessoa(id)

  return (
    <PageContent title="Editar Pessoa" description="">
      <PessoaEdit data={pessoa} />
    </PageContent>
  )
}

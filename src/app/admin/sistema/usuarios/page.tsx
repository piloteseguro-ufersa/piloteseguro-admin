import { columns } from './columns'
import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { getUsers } from '@/services/server/usuarios'

export default async function UsuariosPage() {
  const users = await getUsers()

  return (
    <PageContent title="Usuários">
      <DataTable columns={columns} data={users} />
    </PageContent>
  )
}

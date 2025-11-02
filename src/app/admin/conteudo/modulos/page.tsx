import { columns } from './columns'
import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { getModules } from '@/services/server/module'

export default async function CoursesPage() {
  const modules = await getModules()

  return (
    <PageContent title="Módulos">
      <DataTable columns={columns} data={modules} />
    </PageContent>
  )
}

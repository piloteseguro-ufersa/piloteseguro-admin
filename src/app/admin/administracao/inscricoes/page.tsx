import { columns } from './columns'
import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { getNotices } from '@/services/server/notice'

export default async function CoursesPage() {
  const notices = await getNotices()
  return (
    <PageContent title="Editais">
      <DataTable columns={columns} data={notices} />
    </PageContent>
  )
}

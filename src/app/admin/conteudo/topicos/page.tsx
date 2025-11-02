import { columns } from './columns'
import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { getAllTopics } from '@/services/server/topic'

export default async function CoursesPage() {
  const topics = await getAllTopics()

  return (
    <PageContent title="Tópicos">
      <DataTable columns={columns} data={topics} />
    </PageContent>
  )
}

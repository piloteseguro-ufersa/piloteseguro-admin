import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { getEnrollments } from '@/services/server/enrollments'
import { inscritosColumns } from '../../columns'

export default async function CoursesPage() {
  const enrollments = await getEnrollments()

  return (
    <PageContent title="Inscritos no Edital">
      <DataTable columns={inscritosColumns} data={enrollments} />
    </PageContent>
  )
}

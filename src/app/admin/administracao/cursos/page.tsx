import { columns } from './columns'
import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { getCourses } from '@/services/server/course'

export default async function CoursesPage() {
  const courses = await getCourses()
  return (
    <PageContent title="Cursos">
      <DataTable columns={columns} data={courses} />
    </PageContent>
  )
}

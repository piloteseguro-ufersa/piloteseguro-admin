import { courseValidation, fields } from '../../columns'
import { EditForm } from '@/components/client/forms/edit-form'
import { PageContent } from '@/components/server/page-content'
import { getCourse, updateCourse } from '@/services/server/course'

export default async function UserEditPage({
  params: { id }
}: {
  params: { id: string }
}) {
  const course = await getCourse(id)

  if (!course) return <></>

  return (
    <PageContent title="Editar Curso" description="">
      <EditForm
        data={course}
        sections={fields}
        updateHandler={updateCourse}
        validation={courseValidation}
      />
    </PageContent>
  )
}

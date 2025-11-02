'use client'

import { courseValidation, fields } from '../columns'
import { CreateForm } from '@/components/client/forms/create-form'
import { PageContent } from '@/components/server/page-content'
import { addCourse } from '@/services/server/course'

export default async function CursoAddPage() {
  return (
    <PageContent title="Novo Curso" description="">
      <CreateForm
        validation={courseValidation}
        sections={fields}
        createHandler={addCourse}
      ></CreateForm>
    </PageContent>
  )
}

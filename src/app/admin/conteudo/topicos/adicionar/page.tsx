'use client'

import { topicValidation } from '../columns'
import { CreateForm, Section } from '@/components/client/forms/create-form'
import { PageContent } from '@/components/server/page-content'
import { getModulesOptions } from '@/services/server/module'
import { addTopic, getStatusOptions } from '@/services/server/topic'
import { sendImageToS3 } from '@/services/server/upload'

const fields: Section[] = [
  {
    label: 'Detalhes do Tópico',
    fields: [
      [
        {
          type: 'image',
          field: 'thumbnailUrl',
          label: 'Imagem de Capa',
          uploadFn: sendImageToS3,
          path: 'files/topics'
        }
      ],
      [
        {
          label: 'Título',
          type: 'string',
          field: 'title',
          focus: true
        },
        {
          label: 'Ordem',
          type: 'number',
          field: 'order'
        }
      ],
      [
        {
          label: 'Descrição',
          type: 'text',
          field: 'description'
        }
      ],
      [
        {
          label: 'Módulo',
          type: 'relationship',
          field: 'moduleId',
          loadField: getModulesOptions
        },
        {
          label: 'Status',
          type: 'relationship',
          field: 'status',
          loadField: getStatusOptions
        }
      ]
    ]
  }
]

export default async function TopicAddPage() {
  return (
    <PageContent title="Novo Tópico" description="">
      <CreateForm
        validation={topicValidation}
        sections={fields}
        createHandler={addTopic}
      ></CreateForm>
    </PageContent>
  )
}

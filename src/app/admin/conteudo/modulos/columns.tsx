'use client'

import { DataTableActions } from '@/components/client/data-table-actions'
import { Fields, Section } from '@/components/client/forms/create-form'
import { Switch } from '@/components/client/ui/switch'
import { formatDate } from '@/lib/utils'
import {
  addChoice,
  deleteChoice,
  editChoice,
  getChoicesByQuestion,
  loadChoice
} from '@/services/server/choice'
import { getCoursesOptions } from '@/services/server/course'
import { deleteModule } from '@/services/server/module'
import {
  addQuestion,
  deleteQuestion,
  editQuestion,
  getQuestionsByModule,
  loadQuestion
} from '@/services/server/questionnaire'
import { sendImageToS3 } from '@/services/server/upload'
import { Course, Module } from '@prisma/client'
import { ColumnDef } from '@tanstack/react-table'
import { z } from 'zod'

export const columns: ColumnDef<
  Module & { course: Course; _count: { topics: number } }
>[] = [
  {
    header: 'Ordem',
    accessorKey: 'order',
    enableGlobalFilter: true
  },
  {
    header: 'Título',
    accessorKey: 'title',
    enableGlobalFilter: true
  },
  {
    header: 'Tópicos',
    accessorFn: (row) => {
      return row._count.topics
    }
  },
  {
    header: 'Curso',
    accessorFn: (row) => {
      return row.course.name
    }
  },
  {
    header: 'Criado em',
    accessorKey: 'createdAt',
    accessorFn: (row) => {
      return formatDate(`${row.createdAt}`)
    }
  },
  {
    cell: ({ row }) => {
      return <Switch checked={row.original.status} className="mt-1" />
    },
    header: 'Ativo'
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <DataTableActions row={row} onDelete={deleteModule} />
    }
  }
]

export const fields: Fields = [
  [
    {
      label: 'Título',
      type: 'string',
      field: 'title',
      focus: true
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
      label: 'Curso',
      type: 'relationship',
      field: 'courseId',
      loadField: getCoursesOptions
    }
  ],
  [
    {
      type: 'boolean',
      field: 'status',
      label: 'Ativo?'
    }
  ],
  [
    {
      type: 'image',
      field: 'iconUrl',
      label: 'Ícone',
      uploadFn: sendImageToS3,
      path: 'files/modules'
    }
  ]
]

const questionsListingColumns = [
  {
    header: 'Código',
    accessorKey: 'code',
    enableGlobalFilter: true
  },
  {
    header: 'Título',
    accessorKey: 'title',
    enableGlobalFilter: true
  }
]

const choicesListingColumns = [
  {
    header: 'Correta',
    accessorKey: 'isCorrect'
  },
  {
    header: 'Alternativa',
    accessorKey: 'text',
    enableGlobalFilter: true
  }
]

export const editFields: Section[] = [
  {
    label: 'Dados do Módulo',
    fields: [
      [
        {
          label: 'Descrição',
          type: 'text',
          field: 'description'
        }
      ],
      [
        {
          label: 'Título',
          type: 'string',
          field: 'title',
          focus: true
        }
      ],
      [
        {
          label: 'Curso',
          type: 'relationship',
          field: 'courseId',
          loadField: getCoursesOptions
        }
      ],
      [
        {
          type: 'boolean',
          field: 'status',
          label: 'Ativo?'
        }
      ],
      [
        {
          type: 'image',
          field: 'iconUrl',
          label: 'Ícone',
          uploadFn: sendImageToS3,
          path: 'files/modules'
        }
      ]
    ]
  },
  {
    label: 'Questões do Módulo',
    fields: [
      [
        {
          type: 'crud',
          label: 'Lista de Questões',
          field: 'questions',
          fields: [
            [
              {
                type: 'string',
                label: 'Código',
                field: 'questions.code'
              }
            ],
            [
              {
                type: 'text',
                label: 'Título',
                field: 'questions.title'
              }
            ],
            [
              {
                type: 'image',
                label: 'Imagem',
                uploadFn: sendImageToS3,
                path: 'questions-images',
                field: 'questions.imageUrl'
              }
            ],
            [
              {
                type: 'crud',
                label: 'Alternativas',
                editOnly: true,
                field: 'choices',
                fields: [
                  [
                    {
                      type: 'boolean',
                      label: 'Correta',
                      field: 'choices.isCorrect',
                      default: false
                    }
                  ],
                  [
                    {
                      type: 'string',
                      label: 'Alternativa',
                      field: 'choices.text'
                    }
                  ]
                ],
                listFields: choicesListingColumns,
                listingFn: getChoicesByQuestion,
                loadFn: loadChoice,
                createFn: addChoice,
                editFn: editChoice,
                deleteFn: deleteChoice
              }
            ]
          ],

          listFields: questionsListingColumns,
          listingFn: getQuestionsByModule,
          createFn: addQuestion,
          loadFn: loadQuestion,
          editFn: editQuestion,
          deleteFn: deleteQuestion
        }
      ]
    ]
  }
]

export const moduleValidation = z.object({
  title: z.string({ required_error: 'Campo obrigatório.' }),
  description: z.string({ required_error: 'Campo obrigatório.' }),
  courseId: z.string(),
  status: z.boolean(),
  iconUrl: z.string()
})

'use client'

import { DataTableActions } from '@/components/client/data-table-actions'
import { Section } from '@/components/client/forms/create-form'
import { Switch } from '@/components/client/ui/switch'
import { formatDate } from '@/lib/utils'
import { deleteCourse } from '@/services/server/course'
import { Course } from '@prisma/client'
import { ColumnDef } from '@tanstack/react-table'
import { z } from 'zod'

export const columns: ColumnDef<Course & { _count: { modules: number } }>[] = [
  {
    header: 'Nome',
    accessorKey: 'name',
    enableGlobalFilter: true
  },
  {
    header: 'Módulos',
    accessorFn: (row) => {
      return row._count.modules
    }
  },
  {
    cell: ({ row }) => {
      return <Switch checked={row.original.active} className="mt-1" />
    },
    header: 'Ativo'
  },
  {
    header: 'Criado em',
    accessorKey: 'createdAt',
    accessorFn: (row) => {
      return formatDate(`${row.startDate}`)
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <DataTableActions row={row} onDelete={deleteCourse} />
    }
  }
]

export const fields: Section[] = [
  {
    label: 'Dados do Curso',
    fields: [
      [
        {
          type: 'string',
          field: 'name',
          label: 'Título do Curso',
          focus: true
        }
      ],
      [
        {
          type: 'text',
          field: 'description',
          label: 'Descrição do Curso'
        }
      ],
      [
        {
          type: 'date',
          field: 'startDate',
          label: 'Data de Início'
        }
      ],
      [
        {
          type: 'boolean',
          field: 'active',
          label: 'Ativo?'
        }
      ]
    ]
  }
  // {
  //   label: 'Configurações do Curso',
  //   fields: [
  //     [
  //       {
  //         type: 'number',
  //         field: 'questionsPerModule',
  //         label: 'Questões por módulo',
  //         focus: true,
  //         default: 5
  //       }
  //     ],
  //     [
  //       {
  //         type: 'number',
  //         field: 'questionMaxPoint',
  //         label: 'Nota máxima da questão',
  //         default: 40
  //       }
  //     ],
  //     [
  //       {
  //         type: 'number',
  //         field: 'optionsPerQuestion',
  //         label: 'Alternativas por questão',
  //         default: 4
  //       }
  //     ]
  //   ]
  // }
]

export const courseValidation = z.object({
  name: z.string({ required_error: 'Campo obrigatório.' }),
  active: z.boolean(),
  description: z.string(),
  startDate: z.date(),
  questionsPerModule: z.number(),
  questionMaxPoint: z.number(),
  optionsPerQuestion: z.number()
})

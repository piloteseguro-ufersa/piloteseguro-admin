'use client'
/* eslint-disable react-hooks/rules-of-hooks */

import { DataTableActions } from '@/components/client/data-table-actions'
import { Flex } from '@/components/client/flex'
import { Fields, Section } from '@/components/client/forms/create-form'
import { Button } from '@/components/client/ui/button'
import { Switch } from '@/components/client/ui/switch'
import IconListOl from '@/components/icons/list'
import { formatDate, formatDateTime, formatLocalDateTime } from '@/lib/utils'
import { getCitiesOptions } from '@/services/server/location'
import { deleteNotice } from '@/services/server/notice'
import {
  addVacancy,
  deleteVacancy,
  editVacancy,
  getVacancyByNotice,
  loadVacancy
} from '@/services/server/vacancy'
import { Notice } from '@prisma/client'
import { ColumnDef } from '@tanstack/react-table'
import { usePathname, useRouter } from 'next/navigation'
import { z } from 'zod'

export const columns: ColumnDef<
  Notice & { _count: { enrollments: number } }
>[] = [
  {
    header: 'Título',
    accessorKey: 'title',
    enableGlobalFilter: true
  },
  {
    header: 'Início',
    accessorFn: (row) => {
      return formatLocalDateTime(`${row.startAt}`)
    }
  },
  {
    header: 'Inscrições',
    accessorFn: (row) => {
      return row._count.enrollments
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
      return formatDate(`${row.createdAt}`)
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const router = useRouter()
      const path = usePathname()

      return (
        <Flex className="flex items-center justify-end space-x-1 md:flex-row">
          <Button
            title="Conteúdos"
            variant={'outline'}
            size={'xs'}
            onClick={() => {
              router.push(`${path}/${row.original.id}/inscritos`)
            }}
            className="hover:text-lg"
          >
            <IconListOl />
          </Button>
          <DataTableActions row={row} onDelete={deleteNotice} />
        </Flex>
      )
    }
  }
]

export const inscritosColumns: ColumnDef<
  Notice & { _count: { enrollments: number } }
>[] = [
  {
    header: 'Número',
    accessorKey: 'code',
    enableGlobalFilter: true
  },
  {
    header: 'Nome',
    accessorKey: 'user.person.name',
    enableGlobalFilter: true
  },
  {
    header: 'Naturalidade',
    accessorKey: 'user.person.city.name',
    enableGlobalFilter: true
  },
  {
    header: 'Cidade',
    accessorKey: 'city.name',
    enableGlobalFilter: true
  },
  {
    header: 'Data/Hora',
    accessorKey: 'createdAt',
    accessorFn: (row) => {
      return formatDateTime(`${row.createdAt}`)
    }
  }
]

export const addFields: Fields = [
  [
    {
      type: 'string',
      field: 'title',
      label: 'Título',
      focus: true
    }
  ],
  [
    {
      type: 'string',
      field: 'noticeUrl',
      label: 'URL'
    }
  ],
  [
    {
      type: 'datetime',
      field: 'startAt',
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
const vacanciesListingColumns = [
  {
    header: 'ID Cidade',
    accessorKey: 'city.id'
  },
  {
    header: 'Cidade',
    accessorKey: 'city.name'
  },
  {
    header: 'Vagas',
    accessorKey: 'vacancies'
  }
]

export const editFields: Section[] = [
  {
    label: 'Dados do Edital',
    fields: [
      [
        {
          type: 'string',
          field: 'title',
          label: 'Título',
          focus: true
        }
      ],
      [
        {
          type: 'string',
          field: 'noticeUrl',
          label: 'URL'
        }
      ],
      [
        {
          type: 'datetime',
          field: 'startAt',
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
  },
  {
    label: 'Vagas',
    fields: [
      [
        {
          type: 'crud',
          label: 'Vagas por Cidade',
          editOnly: true,
          field: 'vacancy',
          fields: [
            [
              {
                type: 'relationship',
                loadField: getCitiesOptions,
                label: 'Cidade',
                field: 'vacancy.cityId'
              }
            ],
            [
              {
                type: 'number',
                label: 'Vagas',
                field: 'vacancy.vacancies'
              }
            ]
          ],
          listFields: vacanciesListingColumns,
          listingFn: getVacancyByNotice,
          loadFn: loadVacancy,
          createFn: addVacancy,
          editFn: editVacancy,
          deleteFn: deleteVacancy
        }
      ]
    ]
  }
]

export const noticeValidation = z.object({
  noticeUrl: z.string({ required_error: 'Campo obrigatório.' }),
  active: z.boolean(),
  startAt: z.date(),
  title: z.string()
})

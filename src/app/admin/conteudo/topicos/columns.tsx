'use client'

import TopicContents from './components/topic-contents'
import TopicPreview from './components/topic-preview'
import { DataTableActions } from '@/components/client/data-table-actions'
import { Flex } from '@/components/client/flex'
import { Section } from '@/components/client/forms/create-form'
import { Badge } from '@/components/client/ui/badge'
import { Button } from '@/components/client/ui/button'
import IconListOl from '@/components/icons/list'
import { formatDate } from '@/lib/utils'
import { getModulesOptions } from '@/services/server/module'
import { deleteTopic, getStatusOptions } from '@/services/server/topic'
import { sendImageToS3 } from '@/services/server/upload'
import { Course, Module, Topic } from '@prisma/client'
import { ColumnDef } from '@tanstack/react-table'
import { usePathname, useRouter } from 'next/navigation'
import { z } from 'zod'

/* eslint-disable react-hooks/rules-of-hooks */

/* eslint-disable react-hooks/rules-of-hooks */

/* eslint-disable react-hooks/rules-of-hooks */

/* eslint-disable react-hooks/rules-of-hooks */

export const columns: ColumnDef<
  Topic & { module: Module & { course: Course }; _count: { topics: number } }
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
    header: 'Módulo',
    accessorFn: (row) => {
      return row.module.title
    }
  },
  {
    header: 'Curso',
    accessorFn: (row) => {
      return row.module.course.name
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
      return (
        // <Switch
        //   checked={row.original?.status === 'DRAFT' ? false : true}
        //   className="mt-1"
        // />
        <>
          {row.original?.status === 'DRAFT' ? (
            <Badge variant="destructive">Rascunho</Badge>
          ) : (
            <Badge variant="default" className="bg-green-500">
              Publicado
            </Badge>
          )}
        </>
      )
    },
    header: 'Publicado'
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
              router.push(`${path}/${row.original.id}/editar?tab=1`)
            }}
            className="hover:text-lg"
          >
            <IconListOl />
          </Button>
          <DataTableActions row={row} onDelete={deleteTopic} />
        </Flex>
      )
    }
  }
]

export const fields: Section[] = [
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
  },
  {
    label: 'Conteúdos do Tópico',
    fields: [
      [
        {
          type: 'component',
          Component: TopicContents,
          label: '',
          field: 'contents'
        }
      ]
    ]
  },
  {
    label: 'Visualizar Tópico',
    fields: [
      [
        {
          type: 'component',
          Component: TopicPreview,
          label: '',
          field: 'preview'
        }
      ]
    ]
  }
]

export const topicValidation = z.object({
  title: z.string({ required_error: 'Campo obrigatório.' }),
  order: z.number(),
  description: z.string({ required_error: 'Campo obrigatório.' }),
  moduleId: z.string(),
  status: z.string(),
  thumbnailUrl: z.string()
})

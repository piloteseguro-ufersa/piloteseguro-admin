'use client'

import { DataTableActions } from '@/components/client/data-table-actions'
import { formatDate } from '@/lib/utils'
import { deletePessoa } from '@/services/server/pessoas'
import { Person } from '@prisma/client'
import { ColumnDef } from '@tanstack/react-table'

export const columns: ColumnDef<Person>[] = [
  {
    header: 'Nome',
    accessorKey: 'name',
    enableGlobalFilter: true
  },
  {
    header: 'CPF',
    accessorKey: 'cpf',
    enableGlobalFilter: true
  },
  {
    header: 'Telefone',
    accessorKey: 'telephone'
  },
  {
    header: 'Criação',
    accessorKey: 'createdAt',
    accessorFn: (row) => {
      return formatDate(`${row.createdAt}`)
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <DataTableActions row={row} onDelete={deletePessoa} />
    }
  }
]

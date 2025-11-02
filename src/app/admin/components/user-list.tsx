'use client'

import { DataTable } from '@/components/client/data-table'
import { Flex } from '@/components/client/flex'
import { getSelectedUsers } from '@/services/server/usuarios'
import { ColumnDef } from '@tanstack/react-table'
import { useEffect, useState } from 'react'

export const columns: ColumnDef<any>[] = [
  {
    header: 'Estado',
    accessorKey: 'state',
    enableGlobalFilter: true
  },
  {
    header: 'Cidade',
    accessorKey: 'city',
    enableGlobalFilter: true
  },
  {
    header: 'Nome',
    accessorKey: 'name',
    cell: ({ row }) => {
      return row.original.name.toUpperCase()
    },
    enableGlobalFilter: true
  },
  {
    header: 'Email',
    accessorKey: 'email',
    enableGlobalFilter: true
  }
]

interface IUserReport {
  state?: string | undefined
  city?: string | undefined
  gender?: string | undefined
}

export default function UserList({ state, city, gender }: IUserReport) {
  const [users, setUsers] = useState<any[]>()

  useEffect(() => {
    async function loadData() {
      let data = []

      data = await getSelectedUsers(state, city, gender)

      console.log(data)

      setUsers(data)
    }

    loadData()
  }, [state, city, gender])

  return (
    <Flex className="w-full rounded">
      <DataTable columns={columns} data={users} />
    </Flex>
  )
}

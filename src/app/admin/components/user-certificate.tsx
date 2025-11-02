'use client'

import { DataTable } from '@/components/client/data-table'
import { Flex } from '@/components/client/flex'
import { getUsersWithCertificates } from '@/services/server/certificate'
import { ColumnDef } from '@tanstack/react-table'
import { useEffect, useState } from 'react'

export const columns: ColumnDef<any>[] = [
  {
    header: 'Cidade',
    accessorKey: 'state',
    enableGlobalFilter: true
  },
  {
    header: 'Estado',
    accessorKey: 'city',
    enableGlobalFilter: true
  },
  {
    header: 'Nome',
    accessorKey: 'name',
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
  start?: string | undefined
  end?: string | undefined
}

export default function UserCertificate({
  state,
  city,
  gender,
  start,
  end
}: IUserReport) {
  const [users, setUsers] = useState<any[]>()

  useEffect(() => {
    async function loadData() {
      let data = []

      data = await getUsersWithCertificates(state, city, gender, start, end)

      setUsers(data)
    }

    loadData()
  }, [state, city, gender, start, end])

  return (
    <Flex className="w-full rounded">
      <DataTable columns={columns} data={users} clean />
    </Flex>
  )
}

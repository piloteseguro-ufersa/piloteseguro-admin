'use client'

import IconDelete from '@/components/icons/delete'
import IconEdit from '@/components/icons/edit'
import { formatDate } from '@/lib/utils'
import { Flex } from '../flex'
import { Button } from '../ui/button'
import { Switch } from '../ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '../ui/table'
import { CrudField } from './create-form'

export function SubList<T>({
  id,
  listFields,
  data,
  loadFn,
  deleteFn
}: Partial<CrudField<T>>) {
  return (
    <Flex className="w-full bg-slate-50 drop-shadow-md">
      <Table>
        <TableHeader>
          <TableRow className="bg-sky-700 hover:bg-sky-700">
            {listFields &&
              listFields.map((item, idx) => (
                <TableHead key={idx} className="text-slate-50">
                  <>{item.header}</>
                </TableHead>
              ))}
            <TableHead key={`sublist_actions`} className="text-slate-50" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {data && typeof data === 'object' && data.length ? (
            data.map((row, idx) => {
              return (
                <TableRow key={idx} className="odd:bg-white">
                  {listFields &&
                    listFields.map((field: any, idy) => {
                      return (
                        <TableCell key={idy}>
                          {typeof row[field.accessorKey] === 'boolean' ? (
                            <Switch
                              checked={row[field.accessorKey]}
                              className="mt-1"
                            />
                          ) : typeof row[field.accessorKey] === 'object' ? (
                            formatDate(row[field.accessorKey])
                          ) : field.accessorKey.toString().includes('.') ? (
                            row[field.accessorKey.split('.')[0]][
                              field.accessorKey.split('.')[1]
                            ]
                          ) : (
                            row[field.accessorKey]
                          )}
                        </TableCell>
                      )
                    })}

                  <TableCell
                    key={`${idx}_action`}
                    className="flex justify-end gap-1"
                  >
                    {listFields && loadFn && (
                      <Button
                        title="Editar"
                        variant={'primary'}
                        size={'xs'}
                        className="hover:text-lg"
                        onClick={async (e) => {
                          e.preventDefault()
                          if (id) {
                            await loadFn(row.id)
                          } else {
                            await loadFn(row[listFields[0].accessorKey])
                          }
                        }}
                      >
                        <IconEdit />
                      </Button>
                    )}
                    {listFields && deleteFn && (
                      <Button
                        title="Remover"
                        variant={'destructive'}
                        size={'xs'}
                        className="hover:text-lg"
                        onClick={async (e) => {
                          e.preventDefault()
                          if (id) {
                            await deleteFn(row.id)
                          } else {
                            await deleteFn(row[listFields[0].accessorKey])
                          }
                        }}
                      >
                        <IconDelete />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              )
            })
          ) : (
            <TableRow className="odd:bg-white">
              <TableCell
                colSpan={(listFields?.length || 0) + 1}
                className="p-4 text-center"
              >
                Sem registros.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* <DataTable columns={listFields} data={data} clean /> */}
    </Flex>
  )
}

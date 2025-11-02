'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/client/ui/table'
import { refresh } from '@/lib/utils-server'
import {
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table'
import { X } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { HTMLProps, useEffect, useRef, useState } from 'react'
import IconRefresh from '../icons/refresh'
import { DataTablePagination } from './data-table-pagination'
import { DataTableViewOptions } from './data-table-view-options'
import { FlexCol } from './flex'
import { Button } from './ui/button'
import { Input } from './ui/input'

interface DataTableProps<TData, TValue> {
  columns: any[]
  data: TData[] | undefined
  clean?: boolean
  onRowClick?: (id: string) => void
}

export function IndeterminateCheckbox({
  indeterminate,
  className = '',
  ...rest
}: { indeterminate?: boolean } & HTMLProps<HTMLInputElement>) {
  const ref = useRef<HTMLInputElement>(null!)

  useEffect(() => {
    if (typeof indeterminate === 'boolean') {
      ref.current.indeterminate = !rest.checked && indeterminate
    }
  }, [ref, indeterminate, rest.checked])

  return (
    <input
      type="checkbox"
      ref={ref}
      className={className + ' cursor-pointer'}
      {...rest}
    />
  )
}

export function DataTable<TData, TValue>({
  columns,
  data = [],
  clean,
  onRowClick
}: DataTableProps<TData, TValue>) {
  const [rowSelection, setRowSelection] = useState({})
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')

  const [sorting, setSorting] = useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      globalFilter
    },
    enableRowSelection: true,
    enableGlobalFilter: true,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues()
  })

  const isFiltered =
    table.getPreFilteredRowModel().rows.length >
    table.getFilteredRowModel().rows.length

  const router = useRouter()
  const path = usePathname()

  return (
    <FlexCol className="w-full space-y-2">
      {!clean && (
        <div className="flex items-center justify-between space-x-2">
          <div className="flex flex-1 items-center">
            <Input
              placeholder="Filtrar..."
              value={globalFilter}
              onChange={(event) => {
                setGlobalFilter(event.target.value)
              }}
              className="h-8 w-[150px] shadow lg:w-[250px]"
            />

            {isFiltered && (
              <Button
                variant="ghost"
                onClick={() => setGlobalFilter('')}
                className="ml-1 h-8 px-2 lg:px-3"
              >
                <span className="hidden md:flex">Limpar</span>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="ml-auto hidden h-8 shadow md:flex"
            onClick={() => {
              refresh(path)
            }}
          >
            <IconRefresh />
          </Button>
          <DataTableViewOptions table={table} />
          <Button
            size={'sm'}
            variant={'outline'}
            className="h-8 gap-1 border-[1px] border-green-600/30 
          bg-green-50 font-bold text-green-800 shadow-md
          hover:bg-green-100/90"
            onClick={() => {
              router.push(`${path}/adicionar`)
            }}
          >
            + Adicionar
          </Button>
        </div>
      )}

      <FlexCol className="flex-wrap border shadow">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="">
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      className="bg-gradient-to-b from-sky-600 to-sky-700 py-1 font-bold text-slate-100"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => {
                const original = row.original as { id: string }
                return (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && 'selected'}
                    className={` animate-in fade-in duration-700 odd:bg-slate-50`}
                  >
                    {row.getVisibleCells().map(
                      (cell, idx, arr) =>
                        (!clean && idx < arr.length - 1 && (
                          <TableCell
                            key={cell.id}
                            className={`cursor-pointer whitespace-nowrap py-1`}
                            onClick={() => {
                              if (onRowClick) {
                                onRowClick(original.id)
                              } else {
                                router.push(`${path}/${original.id}`)
                              }
                            }}
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        )) || (
                          <TableCell
                            key={cell.id}
                            className="whitespace-nowrap py-1"
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        )
                    )}
                  </TableRow>
                )
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-16 text-center"
                >
                  Sem resultado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <div className="text-default-foreground bg-slate-200 p-2 font-medium">
          <DataTablePagination clean={clean} table={table} />
        </div>
      </FlexCol>
    </FlexCol>
  )
}

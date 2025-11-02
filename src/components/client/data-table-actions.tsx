'use client'

import { Button } from '@/components/client/ui/button'
import { IResponse } from '@/lib/utils'
import { Row } from '@tanstack/react-table'
import { usePathname, useRouter } from 'next/navigation'
import IconDelete from '../icons/delete'
import IconEdit from '../icons/edit'
import IconView from '../icons/view'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from './ui/alert-dialog'
import { useToast } from './ui/use-toast'

interface DataTableActionsProps<TData> {
  row: Row<TData> & {
    original: {
      id: string
    }
  }
  onDelete?: (id: string) => Promise<IResponse | undefined>
  view?: boolean
  edit?: boolean
  del?: boolean
  messageTitle?: string | null
  messageDescription?: string | null
}

export function DataTableActions<TData>({
  row,
  onDelete = async () => undefined,
  view = true,
  edit = true,
  del = true,
  messageTitle = null,
  messageDescription = null
}: DataTableActionsProps<TData>) {
  const router = useRouter()
  const path = usePathname()

  const { toast } = useToast()

  return (
    <div className="flex items-center justify-end space-x-1 md:flex-row">
      {view && (
        <Button
          title="Visualizar"
          variant={'tertiary'}
          size={'xs'}
          onClick={() => {
            router.push(`${path}/${row.original.id}`)
          }}
          className="hover:text-lg"
        >
          <IconView />
        </Button>
      )}
      {edit && (
        <Button
          title="Editar"
          variant={'primary'}
          size={'xs'}
          onClick={() => {
            router.push(`${path}/${row.original.id}/editar`)
          }}
          className="hover:text-lg"
        >
          <IconEdit />
        </Button>
      )}
      {del && (
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              title="Remover"
              variant={'destructive'}
              size={'xs'}
              className="hover:text-lg"
            >
              <IconDelete />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {messageTitle ??
                  'Tem certeza que deseja excluir esse registro?'}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {messageDescription ??
                  'Não será possível reverter essa ação...'}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                title="Confirmar"
                className="gap-1 bg-red-500 text-white hover:bg-red-600"
                onClick={async () => {
                  await onDelete(row.original.id)
                    .then((response) => {
                      if (response) toast(response)
                      router.refresh()
                    })
                    .catch((reason) => {
                      toast({ title: reason.message, variant: 'destructive' })
                    })
                }}
              >
                <p>Excluir</p>
                <IconDelete />
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  )
}

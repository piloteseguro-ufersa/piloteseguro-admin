'use client'

import { Flex, FlexCol } from '../flex'
import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog'
import { Form } from '../ui/form'
import { Label } from '../ui/label'
import { toast } from '../ui/use-toast'
import { FieldGroup, Fields } from './create-form'
import { FormActions } from './form-actions'
import { SaveButton } from './save-button'
import { SubList } from './sub-list'
import IconAddR from '@/components/icons/add'
import IconRefresh from '@/components/icons/refresh'
import { ColumnDef } from '@tanstack/react-table'
import { useCallback, useEffect, useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'

interface CrudFieldProps {
  name: string
  fields: Fields
  listFields: ColumnDef<any>[]
  createFn: (parentId: string, data: FieldValues) => Promise<any>
  loadFn: (id: string) => Promise<any>
  editFn: (id: string, values: FieldValues) => Promise<any>
  deleteFn: (id: string) => Promise<any>
  listingFn: (id: string) => Promise<ColumnDef<any>[]>
  id: string | undefined
  onChange: (values: any) => void
}

export default function CrudField({
  name,
  fields,
  listFields,
  createFn,
  loadFn,
  editFn,
  deleteFn,
  listingFn,
  id,
  onChange
}: CrudFieldProps) {
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(false)

  const [data, setData] = useState<any[]>()
  const [editData, setEditData] = useState<any>()

  const [, updateState] = useState()
  const forceUpdate = useCallback(() => updateState(undefined), [])

  const newForm = useForm({})

  const editForm = useForm({
    values: editData
  })

  async function loadData() {
    if (id) {
      setData(await listingFn(id))
    } else {
      setData([])
    }
  }

  async function onCreate(values: FieldValues) {
    if (id) {
      await createFn(id, values[Object.keys(values)[0]])
        .then(async (response) => {
          if (response && response.status === 'success') {
            toast(response)
          } else {
            toast(response)
          }
          setOpen(false)

          loadData()
        })
        .catch((reason) => {
          toast({ title: reason.message, variant: 'destructive' })
        })
    } else {
      const newData = data?.concat(values[name])
      setData(newData)
      onChange({
        create: newData
      })

      setOpen(false)
    }
  }

  async function onLoad(rowId: string | undefined) {
    const data = await loadFn(rowId || '')

    setEditData(data)

    setEdit(true)
    setOpen(true)
  }

  async function onEdit(rowId: string, values: FieldValues) {
    await editFn(rowId, values)

    setEdit(true)
    setOpen(true)
  }

  async function onDelete(rowId: string) {
    if (id) {
      return await deleteFn(rowId)
        .then((response) => {
          if (response) toast(response)
          loadData()
          return response
        })
        .catch((reason) => {
          toast({
            title: reason.message,
            variant: 'destructive'
          })
        })
    } else {
      const newData = data?.filter((item) => {
        return Object.values(item)[0] !== rowId
      })

      setData(newData)
      onChange({
        create: newData
      })
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  return (
    <FlexCol className="mb-4 gap-2">
      <Dialog
        open={open}
        onOpenChange={(open) => {
          setEdit(false)
          newForm.reset()
          editForm.reset()
          setOpen(open)
        }}
      >
        <DialogTrigger asChild>
          <Flex className="cursor-pointer justify-start">
            <Button
              size={'sm'}
              variant={'outline'}
              className="h-8 gap-1 space-x-1 border-[1px] border-green-600/30 
              bg-green-50 font-bold text-green-800 shadow-md
              hover:bg-green-100/90"
              onClick={(e) => {
                e.preventDefault()
                setOpen(!open)
              }}
            >
              <IconAddR />
              <Label className="cursor-pointer">Novo</Label>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="ml-auto hidden h-8 shadow md:flex"
              onClick={(e) => {
                e.preventDefault()
                loadData()
              }}
            >
              <IconRefresh />
            </Button>
          </Flex>
        </DialogTrigger>
        <DialogContent className="max-h-screen max-w-screen-lg overflow-y-auto">
          {!edit && (
            <Form {...newForm}>
              <form className="space-y-6">
                <FieldGroup
                  group={fields}
                  form={newForm}
                  control={newForm.control}
                />
                <FormActions>
                  <SaveButton
                    onClick={async (e) => {
                      e.preventDefault()
                      await onCreate(newForm.getValues())
                      newForm.reset()
                    }}
                  />
                </FormActions>
              </form>
            </Form>
          )}
          {edit && (
            <Form {...editForm}>
              <form className="space-y-6">
                <FieldGroup
                  group={fields}
                  form={editForm}
                  control={editForm.control}
                  id={editData[name]?.id}
                />
                <FormActions>
                  <SaveButton
                    onClick={async (e) => {
                      e.preventDefault()
                      if (editData) {
                        await onEdit(
                          editData[name]?.id || '',
                          editForm.getValues()
                        )
                      }
                      await loadData()
                      editForm.reset()
                      setEdit(false)
                      setOpen(false)
                    }}
                  />
                </FormActions>
              </form>
            </Form>
          )}
        </DialogContent>
      </Dialog>
      {(data && (
        <SubList
          id={id}
          listFields={listFields}
          loadFn={onLoad}
          deleteFn={onDelete}
          data={data}
        />
      )) || <Label>Carregando...</Label>}
    </FlexCol>
  )
}

'use client'

import { IResponse } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { ColumnDef } from '@tanstack/react-table'
import { useRouter } from 'next/navigation'
import { Control, FieldValues, useForm } from 'react-hook-form'
import * as z from 'zod'
import { FlexCol } from '../flex'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Form } from '../ui/form'
import { toast } from '../ui/use-toast'
import { CancelButton } from './cancel-button'
import { IOption } from './combobox'
import { Field } from './field'
import { FormActions } from './form-actions'
import { FormRow } from './form-row'
import { SaveButton } from './save-button'

interface CreateFormProps {
  fields?: Fields
  sections?: Section[]
  createHandler: (data: any) => Promise<any>
  validation: z.ZodType
}

export type Field = {
  default?: any
  label: string
  field: string
  dependsOn?: string
  focus?: boolean
  editOnly?: boolean
} & (
  | CommonField
  | RelationField
  | CrudField<ColumnDef<any>>
  | ImageField
  | ComponentField
  | MultiSelectField
)

type CommonField = {
  type:
    | 'string'
    | 'number'
    | 'password'
    | 'boolean'
    | 'date'
    | 'datetime'
    | 'text'
    | 'svg'
}

type MultiSelectField = {
  type: 'multiselect'
  loadField: () => Promise<IOption[]>
}

type RelationField = {
  type: 'relationship'
  loadField: (
    search: string | undefined,
    parentId: string,
    dependsOn?: string
  ) => Promise<IOption[]>
}

export type CrudField<T> = {
  type: 'crud'
  id?: string | undefined
  fields: Fields
  listFields: any[]
  data?: any[]
  listingFn: (id: string) => Promise<T[]>
  createFn: (
    parentId: string,
    values: any
  ) => Promise<IResponse | undefined | boolean>
  loadFn: (id: string) => Promise<any>
  editFn: (id: string, values: FieldValues) => Promise<any>
  deleteFn: (id: string) => Promise<IResponse>
}

export type ImageField = {
  type: 'image'
  uploadFn: (path: string, image: any) => Promise<string>
  path: string
}

export type ComponentField = {
  type: 'component'
  Component: ({ id }: { id: string }) => JSX.Element
}

export type TFieldGroup = Field[]

export type Fields = TFieldGroup[]

export type Section = {
  label: string
  fields: Fields
}

export function FieldGroup({
  group,
  control,
  form,
  id = undefined
}: {
  group: Fields
  control: Control<any, any>
  form: any
  id?: string
}) {
  return (
    <FlexCol className="gap-2  p-2 pb-6">
      {group.map((group, idx) => (
        <FormRow key={idx}>
          {Object.values(group).map((item, idx) => {
            if ((item.editOnly && !!id) || !item.editOnly) {
              return (
                <Field
                  id={id}
                  key={idx}
                  control={control}
                  form={form}
                  formField={item}
                />
              )
            }
          })}
        </FormRow>
      ))}
    </FlexCol>
  )
}

export function CreateForm({
  fields,
  sections,
  createHandler,
  validation
}: CreateFormProps) {
  const router = useRouter()

  const form = useForm<z.infer<typeof validation>>({
    resolver: zodResolver(validation)
  })

  async function onSubmit(values: z.infer<typeof validation>) {
    await createHandler(form.getValues())
      .then((response) => {
        if (response && response.status === 'success') {
          router.back()
          router.refresh()
          toast(response)
        } else {
          toast(response)
        }
      })
      .catch((reason) => {
        toast({ title: reason.message, variant: 'destructive' })
      })
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {fields && (
            <FieldGroup group={fields} control={form.control} form={form} />
          )}

          {sections?.map((section, idx) => (
            <Card key={idx}>
              <CardHeader>
                <CardTitle>{section.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <FlexCol key={idx} className="gap-2 space-y-4">
                  <FieldGroup
                    group={section.fields}
                    control={form.control}
                    form={form}
                  />
                </FlexCol>
              </CardContent>
            </Card>
          ))}

          <FormActions>
            <CancelButton />
            <SaveButton />
          </FormActions>
        </form>
      </Form>
    </>
  )
}

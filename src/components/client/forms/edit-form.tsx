'use client'

import { Form } from '../ui/form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { toast } from '../ui/use-toast'
import { CancelButton } from './cancel-button'
import { FieldGroup, Fields, Section } from './create-form'
import { FormActions } from './form-actions'
import { SaveButton } from './save-button'
import { IResponse } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

export interface EditFormProps {
  data: any
  fields?: Fields
  sections?: Section[]
  activeTab?: string
  updateHandler: (data: any) => Promise<IResponse>
  validation: z.ZodType
}

export function EditForm({
  data,
  fields,
  sections,
  activeTab,
  updateHandler,
  validation
}: EditFormProps) {
  const router = useRouter()

  const form = useForm<z.infer<typeof validation>>({
    resolver: zodResolver(validation),
    defaultValues: data
  })

  async function onSubmit(values: z.infer<typeof validation>) {
    const { id } = data

    toast(await updateHandler({ id, ...values }))

    router.back()
    router.refresh()
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="">
          {fields && (
            <FieldGroup
              id={data.id}
              group={fields}
              form={form}
              control={form.control}
            />
          )}

          {sections && sections.length && (
            <Tabs
              defaultValue={sections[activeTab ? parseInt(activeTab) : 0].label}
            >
              <TabsList className="flex w-full justify-start">
                {sections.map((section, idx) => (
                  <TabsTrigger key={idx} value={section.label}>
                    {section.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {sections.map((section, idx) => (
                <TabsContent
                  key={idx}
                  value={section.label}
                  className="gap-2 space-y-4 p-2 pb-6"
                >
                  <FieldGroup
                    form={form}
                    id={data.id}
                    group={section.fields}
                    control={form.control}
                  />
                </TabsContent>
              ))}
            </Tabs>
          )}

          <FormActions>
            <CancelButton />
            <SaveButton />
          </FormActions>
        </form>
      </Form>
    </>
  )
}

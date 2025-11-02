import { cn } from '@/lib/utils'
import CodeEditor from '@uiw/react-textarea-code-editor'
import { Control, Controller, UseFormReturn } from 'react-hook-form'
import { Flex, FlexCol } from '../flex'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Switch } from '../ui/switch'
import { Textarea } from '../ui/textarea'
import { Combobox } from './combobox'
import { Field } from './create-form'
import CrudField from './crud-field'
import { ImageField } from './image-upload'
import { MultiSelect } from './multi-select'

interface IFormField {
  formField: Field
  control: Control
  form: UseFormReturn
  id: string | undefined
}

export function Field({ formField, control, id, form }: IFormField) {
  const dependsOn = form?.watch(formField.dependsOn || '')

  return (
    <>
      <Controller
        control={control}
        name={formField.field}
        defaultValue={
          formField.type === 'boolean' ? false : formField.default || ''
        }
        render={({ field, fieldState }) => {
          switch (formField.type) {
            case 'relationship':
              return (
                <FlexCol className="flex-1">
                  <FlexCol className="flex-1 gap-2">
                    <Combobox
                      loadOptions={formField.loadField}
                      dependsOn={dependsOn}
                      label={formField.label}
                      control={form.control}
                      autoFocus={formField.focus}
                      {...field}
                    />
                    <Label className="text-destructive">
                      {fieldState.error?.message}
                    </Label>
                  </FlexCol>
                </FlexCol>
              )

            case 'multiselect':
              return (
                <FlexCol className="flex-1">
                  <FlexCol className="flex-1 gap-2">
                    <MultiSelect
                      loadOptions={formField.loadField}
                      label={formField.label}
                      control={control}
                      autoFocus={formField.focus}
                      {...field}
                    />
                    <Label className="text-destructive">
                      {fieldState.error?.message}
                    </Label>
                  </FlexCol>
                </FlexCol>
              )

            case 'boolean':
              return (
                <FlexCol className="flex-1 gap-2">
                  <Label className="text-md">{formField.label}</Label>

                  <Switch
                    checked={Boolean(field.value || false)}
                    onClick={(e) => {
                      field.onChange(!field.value)
                    }}
                    className="mt-1"
                  />
                  <Label className="text-destructive">
                    {fieldState.error?.message}
                  </Label>
                </FlexCol>
              )

            case 'date':
              return (
                <FlexCol className="flex-1 gap-2">
                  <Label className="text-md">{formField.label}</Label>

                  <Input
                    type="date"
                    {...field}
                    value={
                      typeof field.value === 'object'
                        ? field.value?.toISOString().substring(0, 10)
                        : field.value?.substring(0, 10)
                    }
                    onChange={(evt) => {
                      const dt = new Date(evt.target.value)
                      const dtDateOnly = new Date(
                        dt.valueOf() + dt.getTimezoneOffset() * 60 * 1000
                      )
                      field.onChange(dtDateOnly)
                    }}
                  />
                  <Label className="text-destructive">
                    {fieldState.error?.message}
                  </Label>
                </FlexCol>
              )

            case 'datetime':
              return (
                <FlexCol className="flex-1 gap-2">
                  <Label className="text-md">{formField.label}</Label>

                  <Input
                    type="datetime-local"
                    {...field}
                    value={
                      typeof field.value === 'object'
                        ? field.value?.toISOString().substring(0, 16)
                        : field.value?.substring(0, 16)
                    }
                    onChange={(evt) => {
                      const dt = new Date(evt.target.value)
                      const dtDateOnly = new Date(
                        dt.valueOf() - dt.getTimezoneOffset() * 60 * 1000
                      )
                      field.onChange(dtDateOnly)
                      // field.onChange(`${evt.target.value}:00.000Z`)
                    }}
                  />
                  <Label className="text-destructive">
                    {fieldState.error?.message}
                  </Label>
                </FlexCol>
              )

            case 'text':
              return (
                <FlexCol className="flex-1 gap-2">
                  <Label className="text-md">{formField.label}</Label>
                  <Textarea
                    {...field}
                    autoFocus={formField.focus}
                    className={cn(fieldState.invalid ? 'border-red-500' : '')}
                    rows={5}
                  />
                  <Label className="text-destructive">
                    {fieldState.error?.message}
                  </Label>
                </FlexCol>
              )

            case 'svg':
              return (
                <FlexCol className="col-span-4 gap-2">
                  <Label className="text-md">{formField.label}</Label>

                  <CodeEditor
                    value={field.value}
                    language="js"
                    placeholder="Insira o código SVG..."
                    onChange={(evn) => field.onChange(evn.target.value)}
                    wrap="false"
                    className="rounded-lg border bg-slate-200/50 text-slate-200 shadow-md"
                    style={{
                      background: '#fff'
                    }}
                  />
                  <Label className="text-destructive">
                    {fieldState.error?.message}
                  </Label>
                </FlexCol>
              )

            case 'image':
              return (
                <FlexCol className="col-span-4 gap-2">
                  <Label className="text-md">{formField.label}</Label>

                  <Flex className="gap-2">
                    <ImageField
                      handleUpload={async (image) => {
                        const url = await formField.uploadFn(
                          `${formField.path}`,
                          image
                        )

                        field.onChange(url)
                      }}
                    />
                    <div className="h-32">
                      {field.value && (
                        <img
                          src={field.value}
                          height={80}
                          className="h-full shadow-black drop-shadow-lg"
                          alt=""
                        />
                      )}
                    </div>
                  </Flex>

                  <Label className="text-destructive">
                    {fieldState.error?.message}
                  </Label>
                </FlexCol>
              )

            case 'crud':
              return (
                <FlexCol className="flex-1 gap-2">
                  <Label className="text-md">{formField.label}</Label>

                  <CrudField
                    name={formField.field}
                    onChange={(values) => {
                      field.onChange(values)
                    }}
                    id={id}
                    fields={formField.fields}
                    listFields={formField.listFields}
                    loadFn={formField.loadFn}
                    createFn={formField.createFn}
                    editFn={formField.editFn}
                    deleteFn={formField.deleteFn}
                    listingFn={formField.listingFn}
                  />
                </FlexCol>
              )

            case 'component':
              return (
                <FlexCol className="flex-1 gap-2">
                  <Label className="text-md">{formField.label}</Label>
                  <formField.Component id={id || ''} />
                </FlexCol>
              )

            case 'number':
              return (
                <FlexCol className="flex-1 gap-2">
                  <Label className="text-md">{formField.label}</Label>
                  <Input
                    {...field}
                    type="number"
                    min={0}
                    autoFocus={formField.focus}
                    className={cn(fieldState.invalid ? 'border-red-500' : '')}
                    onChange={(evt) => {
                      field.onChange(parseInt(evt.target.value))
                    }}
                  />
                  <Label className="text-destructive">
                    {fieldState.error?.message}
                  </Label>
                </FlexCol>
              )

            default:
              return (
                <FlexCol className="flex-1 gap-2">
                  <Label className="text-md">{formField.label}</Label>
                  <Input
                    {...field}
                    type={formField.type || 'text'}
                    autoFocus={formField.focus}
                    className={cn(fieldState.invalid ? 'border-red-500' : '')}
                  />
                  <Label className="text-destructive">
                    {fieldState.error?.message}
                  </Label>
                </FlexCol>
              )
          }
        }}
      ></Controller>
    </>
  )
}

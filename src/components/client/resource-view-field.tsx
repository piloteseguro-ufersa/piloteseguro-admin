'use client'

import { FlexCol } from './flex'
import { ResourceView } from './resource-view'
import { Switch } from './ui/switch'
import { TLabelValue, formatDateTime, mapLabelValue } from '@/lib/utils'
import SVG from 'react-inlinesvg'

export interface IResourceViewFieldProps {
  field: TLabelValue
}

export function ResourceViewField({ field }: IResourceViewFieldProps) {
  return (
    <FlexCol className="rounded-md shadow-sm">
      <div className="rounded-t-md border-b-[1px]  border-slate-200 bg-slate-200 px-2 py-1 font-medium capitalize text-slate-500 drop-shadow">
        {field.label}
      </div>
      <div className="rounded-b-md bg-slate-50 p-1 px-2 py-1 text-slate-500 drop-shadow">
        {(Object(field.value) instanceof Date && formatDateTime(field.value)) ||
          (field.value?.toString().includes('svg') && (
            <SVG width={64} height={64} src={field.value.toString()} />
          )) ||
          (typeof field.value === 'string' && field.value) ||
          (typeof field.value === 'boolean' && (
            <Switch checked={field.value} className="mt-1" />
          )) ||
          (typeof field.value === 'object' && (
            <ResourceView
              data={mapLabelValue(field.value)}
              className="px-2 py-4"
            />
          ))}
      </div>
    </FlexCol>
  )
}

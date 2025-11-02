import { FlexCol } from './flex'
import { ResourceViewField } from './resource-view-field'
import { TLabelValue, cn } from '@/lib/utils'

interface IResourceViewProps extends React.HTMLAttributes<HTMLDivElement> {
  data: TLabelValue[]
}

export function ResourceView({ data, className }: IResourceViewProps) {
  return (
    <FlexCol className={cn('gap-4', className)}>
      {data.map((field) => {
        if (field.label === 'id') return
        return <ResourceViewField key={field.label} field={field} />
      })}
    </FlexCol>
  )
}

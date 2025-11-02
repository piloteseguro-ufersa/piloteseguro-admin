'use client'

import { cn } from '@/lib/utils'
import { Check, ChevronsUpDown, Search } from 'lucide-react'
import { forwardRef, useEffect, useState } from 'react'
import { Control, ControllerRenderProps, useController } from 'react-hook-form'
import { FlexCol } from '../flex'
import { Button } from '../ui/button'
import { Command, CommandEmpty, CommandGroup, CommandItem } from '../ui/command'
import { Label } from '../ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'

interface ComboboxProps {
  control?: Control
  name: string
  label?: string
  loadOptions: (search?: string, id?: any, dependsOn?: string) => Promise<any>
  dependsOn: string
  autoFocus?: boolean
  handleSelect?: (value: string) => void
  direction?: 'row' | 'col'
}

export interface IOption {
  value: string | bigint
  label: string
}

export const Combobox: any = forwardRef<ControllerRenderProps, ComboboxProps>(
  (
    {
      control,
      name,
      label,
      loadOptions,
      dependsOn,
      autoFocus = false,
      handleSelect,
      direction
    },
    ref
  ) => {
    const { field, fieldState } = useController({ control, name })
    const [options, setOptions] = useState<IOption[]>([])
    const [open, setOpen] = useState(false)
    const [search, setSearch] = useState('')

    useEffect(() => {
      const handleLoadOptions = async () => {
        return await loadOptions(search, field.value || null, dependsOn)
      }

      handleLoadOptions().then((options: any[]) => {
        if (options) setOptions(options.slice(0, 20))
      })
    }, [loadOptions, search, dependsOn, field.value])

    return (
      <FlexCol
        className={`${
          direction === 'row' ? 'flex-row items-center' : ''
        } flex-1 gap-2`}
      >
        <Label className="text-md">{label}</Label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild className="flex-1 bg-white drop-shadow-md">
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className={cn(
                fieldState.invalid ? 'border-red-500' : '',
                'justify-between'
              )}
              onFocus={() => {
                if (!field.value) setOpen(true)
              }}
            >
              {field.value
                ? options.find(
                    (item) =>
                      item.value === field.value ||
                      item.value === field.value.id
                  )?.label
                : 'Select options...'}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="relative left-0 p-0">
            <Command>
              <div
                className="flex items-center border-b px-3"
                cmdk-input-wrapper=""
              >
                <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
                <input
                  className={
                    'flex h-11 w-full select-none rounded-md border-none bg-transparent py-3 text-sm shadow-none outline-none ring-offset-0 placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50'
                  }
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                  }}
                  placeholder="Search options..."
                />
              </div>
              <CommandEmpty>No options found.</CommandEmpty>
              <CommandGroup className="overflow-auto">
                {options.map((item: IOption) => (
                  <CommandItem
                    key={item.value.toString()}
                    onSelect={(currentValue) => {
                      field.onChange(item.value)

                      if (handleSelect) handleSelect(item.value.toString())
                      setOpen(false)
                    }}
                  >
                    <Check
                      className={cn(
                        'mr-2 h-4 w-4',
                        field.value === item.value ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                    {item.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </Command>
          </PopoverContent>
        </Popover>
      </FlexCol>
    )
  }
)

Combobox.displayName = 'Combobox'

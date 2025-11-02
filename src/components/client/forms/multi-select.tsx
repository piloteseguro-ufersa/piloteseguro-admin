'use client'

import { FlexCol } from '../flex'
import { Label } from '../ui/label'
import { ScrollArea } from '../ui/scroll-area'
import { Badge } from '@/components/client/ui/badge'
import { Button } from '@/components/client/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem
} from '@/components/client/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/client/ui/popover'
import { Separator } from '@/components/client/ui/separator'
import { toast } from '@/components/client/ui/use-toast'
import { cn } from '@/lib/utils'
import { CheckIcon, PlusCircleIcon } from 'lucide-react'
import { forwardRef, useEffect, useState } from 'react'
import { Control, ControllerRenderProps, useController } from 'react-hook-form'
import { z } from 'zod'

const schema = z.object({
  array_field: z.array(z.string()).optional()
})

interface IOption {
  value: string
  label: string
}

interface MultiSelectProps {
  control?: Control
  name: string
  label?: string
  loadOptions: (search?: string, id?: any) => Promise<any>
  autoFocus?: boolean
}

export const MultiSelect: any = forwardRef<
  ControllerRenderProps,
  MultiSelectProps
>(({ control, name, label, loadOptions, autoFocus = false }, ref) => {
  const [selectedValues, setSelectedValues] = useState<string[]>([])
  const [options, setOptions] = useState<IOption[]>([])

  const { field, fieldState } = useController({ control, name })

  useEffect(() => {
    async function loadSelectItems() {
      setOptions(await loadOptions())
    }

    loadSelectItems()

    setSelectedValues(field.value || [])
  }, [])

  function onSubmit(data: z.infer<typeof schema>) {
    toast({
      title: 'You submitted the following values:',
      description: (
        <pre className="mt-2 w-[340px] rounded-md bg-slate-600 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      )
    })
  }

  return (
    <FlexCol className="gap-1">
      <Label className="text-md">{label}</Label>

      <Popover>
        <PopoverTrigger asChild className="">
          <Button variant="outline" className="w-full justify-start shadow-md">
            <PlusCircleIcon className="mr-2 h-4 w-4" />
            {selectedValues?.length > 0 && (
              <>
                <Separator orientation="vertical" className="mx-2 h-4" />
                <Badge
                  variant="secondary"
                  className="rounded-sm bg-slate-200 px-1 font-normal lg:hidden"
                >
                  {selectedValues.length}
                </Badge>
                <div className="flex space-x-1">
                  {selectedValues.length > 4 ? (
                    <Badge
                      variant="secondary"
                      className="rounded-sm bg-slate-200 px-1 font-normal"
                    >
                      {selectedValues.length} selected
                    </Badge>
                  ) : (
                    options
                      .filter((option) => selectedValues.includes(option.value))
                      .map((option) => (
                        <Badge
                          variant="secondary"
                          key={option.value}
                          className="rounded-sm bg-slate-200 px-1 font-normal"
                        >
                          {option.label}
                        </Badge>
                      ))
                  )}
                </div>
              </>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0" align="start">
          <ScrollArea className="flex max-h-[400px] overflow-y-scroll">
            <Command>
              <CommandInput placeholder="Filtrar..." className="h-9" />
              <CommandEmpty>No result found.</CommandEmpty>
              <CommandGroup>
                {options.map((option, index) => {
                  const isSelected = selectedValues.includes(option.value)
                  return (
                    <CommandItem
                      key={index}
                      onSelect={() => {
                        let filterValues

                        if (isSelected) {
                          filterValues = Array.from(
                            selectedValues.filter(
                              (item) => item !== option.value
                            )
                          )
                        } else {
                          selectedValues.push(option.value)
                          filterValues = Array.from(selectedValues)
                        }
                        setSelectedValues(filterValues)
                        field.onChange(filterValues)
                      }}
                    >
                      <div
                        className={cn(
                          'mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary',
                          isSelected
                            ? 'bg-primary text-primary-foreground'
                            : 'opacity-50 [&_svg]:invisible'
                        )}
                      >
                        <CheckIcon className={cn('h-4 w-4')} />
                      </div>
                      <span>{option.label}</span>
                    </CommandItem>
                  )
                })}
              </CommandGroup>
            </Command>
          </ScrollArea>
        </PopoverContent>
      </Popover>
    </FlexCol>
  )
})

MultiSelect.displayName = 'MultiSelect'

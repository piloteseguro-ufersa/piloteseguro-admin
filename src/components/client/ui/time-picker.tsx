'use client'

import { TimeField } from './time-field'
import React from 'react'
import { TimeValue } from 'react-aria'
import { TimeFieldStateOptions } from 'react-stately'

const TimePicker = React.forwardRef<
  HTMLDivElement,
  Omit<TimeFieldStateOptions<TimeValue>, 'locale'>
>((props, forwardedRef) => {
  return <TimeField {...props} />
})

TimePicker.displayName = 'TimePicker'

export { TimePicker }

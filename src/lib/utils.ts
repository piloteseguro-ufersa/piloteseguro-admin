import { GetResult } from '@prisma/client/runtime/library'
import bcrypt from 'bcryptjs'
import { clsx, type ClassValue } from 'clsx'
import * as React from 'react'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(input: string | number): string {
  const date = new Date(input)
  return date.toLocaleDateString('pt-BR', {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric'
  })
}

export function formatDateTime(
  input: string | undefined | null | boolean | object
): string {
  if (!input && typeof input !== 'string') return ''

  const date = new Date(input.toString())

  return date
    .toLocaleDateString('pt-BR', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
    .replace(',', '')
}

export function formatLocalDateTime(
  input: string | undefined | null | boolean | object
): string {
  if (!input && typeof input !== 'string') return ''

  const date = new Date(input.toString())

  const dtDateOnly = new Date(
    date.valueOf() + date.getTimezoneOffset() * 60 * 1000
  )

  return dtDateOnly
    .toLocaleDateString('pt-BR', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
    .replace(',', '')
}

export function formatTime(
  input: string | undefined | null | boolean | object
): string {
  if (!input && typeof input !== 'string') return ''

  const date = new Date(input.toString())

  return date
    .toLocaleDateString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
    .replace(',', '')
    .substring(11, 16)
}

export function absoluteUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_APP_URL}${path}`
}

export function getValidChildren(children: React.ReactNode) {
  return React.Children.toArray(children).filter((child) =>
    React.isValidElement(child)
  ) as React.ReactElement[]
}

export interface IResponse {
  status: 'success' | 'error' | 'warning'
  title: string
  description: string
  variant: 'default' | 'destructive' | 'success'
}

export function success(title: string, description?: string) {
  return {
    status: 'success',
    title,
    description,
    variant: 'success'
  } as IResponse
}

export function error(title: string, description?: string) {
  return {
    status: 'error',
    title,
    description,
    variant: 'destructive'
  } as IResponse
}

export const filterOptionsBy = (options: any, filter: string) => {
  return options.filter(({ label }: { label: string }) =>
    label.toLowerCase().includes(filter.toLowerCase())
  )
}

export function hashPass(plainPass: string) {
  return bcrypt.hash(plainPass, 10).then((hash: string) => hash)
}

export function comparePass(plain: string, hashPass: string): Promise<boolean> {
  return bcrypt.compare(plain, hashPass).then((isSame) => isSame)
}

export const sleep = (delay: number) =>
  new Promise((resolve) => setTimeout(resolve, delay))

type ObjectArray = { [key: string]: string }
export type TLabelValue = {
  label: string
  value: string | boolean | object | null | undefined
}

export function mapLabelValue(resource: GetResult<any, any> | null) {
  if (!resource) return []

  return Object.keys(resource as ObjectArray).map<TLabelValue>((key) => ({
    label: key,
    value: resource[key]
  }))
}

export function getRandomNumber(digit: number) {
  return Math.random().toFixed(digit).split('.')[1]
}

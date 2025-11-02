import { useState, useEffect } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = <T, F>(
  store: (callback: (state: T) => unknown) => unknown,
  callback: (state: T) => F
) => {
  const result = store(callback) as F
  const [data, setData] = useState<F>()

  useEffect(() => {
    setData(result)
  }, [result])

  return data
}

interface HomeState {
  serviceFilter: string
  setServiceFilter: (filter: string) => void
}

export const useHomeStore = create<HomeState>()(
  persist(
    (set) => ({
      serviceFilter: '',
      setServiceFilter: (filter) => {
        set({ serviceFilter: filter })
      }
    }),
    {
      name: 'home'
    }
  )
)

"use client"

import * as React from "react"

type Options<T> = {
  defaultValue: T
  serialize?: (value: T) => string
  deserialize?: (raw: string) => T
}

const defaultSerialize = <T,>(value: T) => JSON.stringify(value)
const defaultDeserialize = <T,>(raw: string) => JSON.parse(raw) as T

export function useLocalStorageState<T>(key: string, options: Options<T>) {
  const {
    defaultValue,
    serialize = defaultSerialize,
    deserialize = defaultDeserialize,
  } = options

  const [state, setState] = React.useState<T>(defaultValue)
  const hasHydrated = React.useRef(false)

  React.useEffect(() => {
    if (hasHydrated.current) return
    hasHydrated.current = true

    try {
      const raw = window.localStorage.getItem(key)
      if (raw == null) return
      setState(deserialize(raw))
    } catch {
      // ignore corrupted storage and keep defaultValue
    }
  }, [key, deserialize])

  React.useEffect(() => {
    if (!hasHydrated.current) return
    try {
      window.localStorage.setItem(key, serialize(state))
    } catch {
      // ignore quota/serialization errors
    }
  }, [key, state, serialize])

  return [state, setState] as const
}


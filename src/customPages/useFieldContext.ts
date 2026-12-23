import { useMemo } from 'react'
import { useSources } from '../dataSources'
import type { FieldContext } from './fields'
import { usePages } from './pagesContext'

export function useFieldContext(): FieldContext {
  const { sources } = useSources()
  const { pages } = usePages()
  return useMemo(() => ({ sources, pages }), [sources, pages])
}

import { useMemo, type PropsWithChildren } from 'react'
import { upsertById } from '../storage/upsertById'
import { useStoredValue } from '../storage/useStoredValue'
import { SourcesContext, type SourcesContextValue } from './sourcesContext'
import { loadSources, SOURCES_KEY, storeSources } from './sourceStorage'

export function SourcesProvider({ children }: PropsWithChildren) {
  const [sources, commit] = useStoredValue(
    SOURCES_KEY,
    loadSources,
    storeSources,
  )
  const value = useMemo<SourcesContextValue>(
    () => ({
      sources,
      // Đọc lại từ bộ nhớ để không ghi đè thay đổi của tab khác.
      saveSource: (source) => commit(upsertById(loadSources(), source)),
      deleteSource: (id) =>
        commit(loadSources().filter((source) => source.id !== id)),
    }),
    [sources, commit],
  )
  return <SourcesContext value={value}>{children}</SourcesContext>
}

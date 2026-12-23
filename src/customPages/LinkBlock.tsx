import { useHref, useLinkClickHandler } from 'react-router'
import { AppButton } from '../components'
import type { BlockProps } from './fields'
import { resolveLink } from './links'
import { usePages } from './pagesContext'
import { isInternalUrl } from './url'

export function LinkBlock({ props }: { props: BlockProps }) {
  const { pages } = usePages()
  const { label } = props
  const url = resolveLink(props, pages)
  if (url === null) return <AppButton disabled>{label}</AppButton>
  if (isInternalUrl(url)) return <InternalLink label={label} url={url} />
  return (
    <AppButton type="primary" href={url} target="_blank" rel="noopener noreferrer">
      {label}
    </AppButton>
  )
}

function InternalLink({ label, url }: { label: string; url: string }) {
  const href = useHref(url)
  const onClick = useLinkClickHandler<HTMLAnchorElement>(url)
  return (
    <AppButton
      type="primary"
      href={href}
      onClick={(event) =>
        onClick(event as unknown as Parameters<typeof onClick>[0])
      }
    >
      {label}
    </AppButton>
  )
}

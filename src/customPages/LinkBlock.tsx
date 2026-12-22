import { useHref, useLinkClickHandler } from 'react-router'
import { AppButton } from '../components'
import { isInternalUrl, isSafeUrl } from './url'

interface LinkBlockProps {
  label: string
  url: string
}

export function LinkBlock({ label, url }: LinkBlockProps) {
  if (!isSafeUrl(url)) return <AppButton disabled>{label}</AppButton>
  if (isInternalUrl(url)) return <InternalLink label={label} url={url} />
  return (
    <AppButton type="primary" href={url} target="_blank" rel="noopener noreferrer">
      {label}
    </AppButton>
  )
}

function InternalLink({ label, url }: LinkBlockProps) {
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

import type { ComponentProps } from 'react'
import { Link } from 'react-router'
import { isInternalUrl } from './url'

type SmartLinkProps = Omit<ComponentProps<'a'>, 'href'> & { href: string }

/** Trang trong ứng dụng mở tại chỗ, địa chỉ ngoài mở ở tab mới. */
export function SmartLink({ href, children, ...props }: SmartLinkProps) {
  return isInternalUrl(href) ? (
    <Link {...props} to={href}>
      {children}
    </Link>
  ) : (
    <a {...props} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

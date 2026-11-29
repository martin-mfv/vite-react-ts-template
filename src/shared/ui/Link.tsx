import { Link as AriaLink, type LinkProps as AriaLinkProps } from 'react-aria-components'

import { buttonStyles, type ButtonVariant } from './buttonStyles'

export type LinkProps = Omit<AriaLinkProps, 'className'> & {
  /** Cho link trông như nút bấm (ví dụ nút kêu gọi hành động ở landing). */
  variant?: ButtonVariant | 'text'
  className?: string
}

/**
 * Link điều hướng. Render ra thẻ <a href> thật (crawler đọc được) và chuyển trang qua
 * TanStack Router nhờ RouterProvider trong RootLayout.
 */
export function Link({ variant = 'text', className = '', ...props }: LinkProps) {
  const styles =
    variant === 'text'
      ? `rounded-sm font-medium text-primary underline-offset-4 data-hovered:underline ${className}`
      : buttonStyles(variant, className)
  return <AriaLink {...props} className={styles} />
}

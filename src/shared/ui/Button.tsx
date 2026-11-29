import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components'

import { buttonStyles, type ButtonVariant } from './buttonStyles'

export type ButtonProps = Omit<AriaButtonProps, 'className'> & {
  variant?: ButtonVariant
  className?: string
}

/**
 * Nút bấm. React Aria lo phần accessibility: bàn phím (Enter, Space), focus, trạng thái
 * disabled/pending. Dùng `onPress` thay cho `onClick`.
 */
export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  return <AriaButton {...props} className={buttonStyles(variant, className)} />
}

import type { Ref } from 'react'
import {
  FieldError,
  Input,
  Label,
  Text,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
} from 'react-aria-components'

export type TextFieldProps = Omit<AriaTextFieldProps, 'className'> & {
  label: string
  description?: string
  /** Thông báo lỗi (ví dụ từ React Hook Form). Có giá trị thì ô nhập chuyển sang trạng thái lỗi. */
  errorMessage?: string
  placeholder?: string
  className?: string
  /** Ref tới thẻ <input>, để React Hook Form focus vào ô lỗi đầu tiên. */
  ref?: Ref<HTMLInputElement>
}

/**
 * Ô nhập có nhãn, mô tả và lỗi. React Aria tự nối label, mô tả và lỗi với input
 * (aria-labelledby, aria-describedby, aria-invalid) để trình đọc màn hình đọc đúng.
 */
export function TextField({
  label,
  description,
  errorMessage,
  placeholder,
  className = '',
  ref,
  ...props
}: TextFieldProps) {
  return (
    <AriaTextField
      {...props}
      isInvalid={Boolean(errorMessage) || props.isInvalid}
      className={`flex flex-col gap-1.5 ${className}`}
    >
      <Label className="text-sm font-medium">{label}</Label>
      <Input
        ref={ref}
        placeholder={placeholder}
        className="h-11 rounded-control border border-border bg-surface px-3 text-base outline-none data-focused:border-primary data-invalid:border-danger"
      />
      {description && (
        <Text slot="description" className="text-sm text-ink-muted">
          {description}
        </Text>
      )}
      <FieldError className="text-sm text-danger">{errorMessage}</FieldError>
    </AriaTextField>
  )
}

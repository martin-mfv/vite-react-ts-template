import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { Form } from 'react-aria-components'

import { z } from '@/shared/lib/zod'
import { Button } from '@/shared/ui/Button'
import { TextField } from '@/shared/ui/TextField'

const loginSchema = z.object({
  email: z.email('Email chưa đúng định dạng'),
})

export type LoginValues = z.infer<typeof loginSchema>

type LoginFormProps = { onSubmit: (values: LoginValues) => Promise<void> | void }

/** Form thuần: chỉ validate và gọi onSubmit. Không biết gì về router hay xác thực, nên dễ test. */
export function LoginForm({ onSubmit }: LoginFormProps) {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '' },
  })

  return (
    // validationBehavior="aria": tắt bong bóng lỗi của trình duyệt, lỗi hiển thị theo Zod.
    <Form
      onSubmit={handleSubmit(onSubmit)}
      validationBehavior="aria"
      className="flex flex-col gap-5"
    >
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="ban@vidu.com"
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            name={field.name}
            ref={field.ref}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Button type="submit" isPending={isSubmitting}>
        Đăng nhập
      </Button>
    </Form>
  )
}

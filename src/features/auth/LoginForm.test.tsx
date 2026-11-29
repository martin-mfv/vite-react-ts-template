import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { findA11yViolations } from '@/test/axe'

import { LoginForm } from './LoginForm'

describe('LoginForm', () => {
  it('báo lỗi và không gửi khi email sai định dạng', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Email'), 'khong-phai-email')
    await user.click(screen.getByRole('button', { name: 'Đăng nhập' }))

    expect(await screen.findByText('Email chưa đúng định dạng')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('gửi email hợp lệ', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Email'), 'co.giao@vidu.com')
    await user.click(screen.getByRole('button', { name: 'Đăng nhập' }))

    expect(onSubmit).toHaveBeenCalledWith({ email: 'co.giao@vidu.com' }, expect.anything())
  })

  it('không có lỗi accessibility', async () => {
    const { container } = render(<LoginForm onSubmit={vi.fn()} />)
    expect(await findA11yViolations(container)).toEqual([])
  })
})

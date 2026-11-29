import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { findA11yViolations } from '@/test/axe'

import { Button } from './Button'

describe('Button', () => {
  it('gọi onPress khi bấm chuột hoặc phím Enter', async () => {
    const user = userEvent.setup()
    const onPress = vi.fn()
    render(<Button onPress={onPress}>Lưu</Button>)

    const button = screen.getByRole('button', { name: 'Lưu' })
    await user.click(button)
    button.focus()
    await user.keyboard('{Enter}')

    expect(onPress).toHaveBeenCalledTimes(2)
  })

  it('không gọi onPress khi bị vô hiệu hoá', async () => {
    const user = userEvent.setup()
    const onPress = vi.fn()
    render(
      <Button onPress={onPress} isDisabled>
        Lưu
      </Button>,
    )

    await user.click(screen.getByRole('button', { name: 'Lưu' }))

    expect(onPress).not.toHaveBeenCalled()
  })

  it('không có lỗi accessibility', async () => {
    const { container } = render(<Button>Lưu</Button>)
    expect(await findA11yViolations(container)).toEqual([])
  })
})

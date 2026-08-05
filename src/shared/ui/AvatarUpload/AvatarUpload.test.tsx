import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { AvatarUpload } from './AvatarUpload'

describe('AvatarUpload', () => {
  const objectUrl = vi.fn(() => 'blob:avatar')

  beforeAll(() => {
    vi.stubGlobal('URL', { createObjectURL: objectUrl, revokeObjectURL: vi.fn() })
  })

  afterAll(() => {
    vi.unstubAllGlobals()
  })

  it('opens the image file input from the upload button', async () => {
    const user = userEvent.setup()
    render(<AvatarUpload />)

    const input = screen.getByLabelText('Выберите изображение для аватара')
    const clickSpy = vi.spyOn(input, 'click')

    await user.click(screen.getByRole('button', { name: 'Загрузить фото' }))

    expect(input).toHaveAttribute('accept', 'image/*')
    expect(clickSpy).toHaveBeenCalledOnce()
  })

  it('shows a preview and calls callbacks after a valid image is selected', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const onFileSelect = vi.fn()

    render(<AvatarUpload onChange={onChange} onFileSelect={onFileSelect} />)
    const file = new File(['avatar'], 'avatar.png', { type: 'image/png' })

    await user.upload(screen.getByLabelText('Выберите изображение для аватара'), file)

    expect(screen.getByAltText('Предпросмотр аватара')).toHaveAttribute('src', 'blob:avatar')
    expect(onChange).toHaveBeenCalledWith(file)
    expect(onFileSelect).toHaveBeenCalledWith(file)
  })

  it('rejects files that exceed the configured size limit', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<AvatarUpload maxFileSize={1024} onChange={onChange} />)

    const file = new File(['a'.repeat(1025)], 'avatar.png', { type: 'image/png' })
    await user.upload(screen.getByLabelText('Выберите изображение для аватара'), file)

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Размер изображения не должен превышать 1 КБ',
    )
    expect(onChange).not.toHaveBeenCalled()
  })

  it('disables the upload button and file input', () => {
    render(<AvatarUpload disabled />)

    expect(screen.getByRole('button', { name: 'Загрузить фото' })).toBeDisabled()

    expect(screen.getByLabelText('Выберите изображение для аватара')).toBeDisabled()
  })

  it.each([
    ['sm', '48px'],
    ['md', '54px'],
    ['lg', '244px'],
  ] as const)('applies %s size', (size, expectedSize) => {
    render(<AvatarUpload size={size} />)
    const wrapper = screen.getByTestId('avatar-preview')
    expect(wrapper.style.getPropertyValue('--avatar-size')).toBe(expectedSize)
  })
})

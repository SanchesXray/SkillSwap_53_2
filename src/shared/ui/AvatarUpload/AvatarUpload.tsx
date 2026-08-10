import { useEffect, useId, useRef, useState } from 'react'
import GalleryEdit from "../../../../public/assets/profile/gallery-edit.svg?react"
const DEFAULT_MAX_FILE_SIZE = 5 * 1024 * 1024

// Размеры для разных вариантов
const SIZE_MAP = {
  sm: 48,
  md: 54,
  lg: 244,
}

const formatFileSize = (size: number) => {
  if (size >= 1024 * 1024) {
    return `${Math.round(size / 1024 / 1024)} МБ`
  }

  return `${Math.ceil(size / 1024)} КБ`
}

export type AvatarUploadSize = 'sm' | 'md' | 'lg'

export interface AvatarUploadProps {
  avatarUrl?: string | null
  /** Maximum allowed image size in bytes. Defaults to 5 MB. */
  maxFileSize?: number
  /** Called after a valid image is selected. */
  onChange?: (file: File) => void
  /** Alias for onChange, for more explicit use at the call site. */
  onFileSelect?: (file: File) => void
  /** Called when the selected file does not pass validation. */
  onError?: (message: string) => void
  /** Ошибка извне (например, форма не смогла обработать выбранный файл). */
  error?: string | null
  className?: string
  disabled?: boolean
  size?: AvatarUploadSize
}

export function AvatarUpload({
  avatarUrl,
  maxFileSize = DEFAULT_MAX_FILE_SIZE,
  onChange,
  onFileSelect,
  onError,
  error,
  className,
  disabled = false,
  size = 'sm',
}: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const objectUrlRef = useRef<string>()
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(avatarUrl ?? undefined)
  const [internalError, setInternalError] = useState<string>()

  // Вычисляем размер в пикселях
  const pixelSize = typeof size === 'number' ? size : SIZE_MAP[size] || 54

  // Аватар приходит асинхронно (и меняется после сохранения) — синхронизируем превью
  useEffect(() => {
    setPreviewUrl(avatarUrl ?? undefined)
  }, [avatarUrl])

  // Освобождаем blob-ссылку последнего выбранного файла при размонтировании
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
      }
    }
  }, [])

  const visibleError = internalError ?? error ?? undefined

  const reportError = (message: string) => {
    setInternalError(message)
    onError?.(message)
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (!file) {
      return
    }

    if (!file.type.startsWith('image/')) {
      reportError('Можно загрузить только изображение')
      return
    }

    if (file.size > maxFileSize) {
      reportError(`Размер изображения не должен превышать ${formatFileSize(maxFileSize)}`)
      return
    }

    setInternalError(undefined)

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
    }
    objectUrlRef.current = URL.createObjectURL(file)
    setPreviewUrl(objectUrlRef.current)

    onChange?.(file)

    if (onFileSelect !== onChange) {
      onFileSelect?.(file)
    }
  }

  const rootClassName = ['inline-flex flex-col items-center gap-1', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={rootClassName}>
      <div
        data-testid="avatar-preview"
        className="relative shrink-0 rounded-full border border-gray-300"
        style={{
          width: 240,
          height: 240,
        }}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[var(--color-bg-card)]">
          {previewUrl ? (
            <img
              className="w-full h-full object-cover"
              src={previewUrl}
              alt="Предпросмотр аватара"
            />
          ) : (
            <svg
              className="w-full h-full fill-none stroke-[var(--color-text)] stroke-[1.25] stroke-linecap-round stroke-linejoin-round"
              viewBox="0 0 24 24"
              aria-hidden="true"
              style={{ padding: pixelSize * 0.375 }}
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c.8-4 3.6-6 8-6s7.2 2 8 6" />
            </svg>
          )}
        </div>
        <button
          className="absolute inline-flex justify-center items-center rounded-full p-0 text-[var(--color-text)] bg-[var(--color-primary-hover)] hover:not-disabled:bg-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] focus-visible:outline-offset-2 disabled:bg-[var(--color-disabled)] disabled:cursor-not-allowed"
          type="button"
          aria-label="Загрузить фото"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          style={{
            width: 56,
            height: 56,
            right: pixelSize * -0.005,
            bottom: pixelSize * -0.005,
          }}
        >
          <GalleryEdit/>
          
        </button>
      </div>
      <input
        ref={inputRef}
        id={inputId}
        className="absolute w-px h-px -m-px p-0 overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap"
        type="file"
        accept="image/*"
        tabIndex={-1}
        disabled={disabled}
        aria-label="Выберите изображение для аватара"
        onChange={handleFileChange}
      />
      {visibleError && (
        <p
          className="max-w-[180px] text-[var(--color-error)] font-roboto text-xs leading-4 text-center"
          role="alert"
        >
          {visibleError}
        </p>
      )}
    </div>
  )
}
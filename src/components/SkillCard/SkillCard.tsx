import { useEffect, useState } from 'react'
import { Heart, Clock } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { Dialog, DialogContent } from '@/shared/ui/dialog'
import { GallerySwiper } from '@/components/swiper'
import { cn } from '@/shared/lib/utils'
import { getAuthUser } from '@/features/auth/model/authUtils'

import MoreSquareIcon from '../../../public/assets/skill-card/icons/more-square.svg?react'
import ShareIcon from '../../../public/assets/skill-card/icons/share.svg?react'

type SkillCardProps = {
  title: string
  category: string
  description: string
  images?: (File | string)[]
  authorId?: string
  isExchangeOffered?: boolean
  isLiked?: boolean
  onLike?: () => void
  onSubmit?: () => void
  isRegistration?: boolean
  isSubmitting?: boolean
  onClose?: () => void
}

export function SkillCard({
  title,
  description,
  category,
  images,
  authorId,
  isExchangeOffered = false,
  isLiked = false,
  onLike,
  onSubmit,
  isRegistration,
  isSubmitting,
  onClose
}: SkillCardProps) {
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const [swiperIndex, setSwiperIndex] = useState<number | null>(null)

  useEffect(() => {
    if (!images || images.length === 0) {
      setImageUrls([])
      return
    }

    if (!(images[0] instanceof File)) {
      setImageUrls(images as string[])
      return
    }

    const urls = (images as File[]).map((image) => URL.createObjectURL(image))
    setImageUrls(urls)

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [images])

  const [mainImage, ...restImages] = imageUrls
  const thumbnails = restImages.slice(0, 3)
  const extraCount = imageUrls.length - 4

  const currentUser = getAuthUser()
  const isOwnProfile = !isRegistration && currentUser?.id === authorId
  const isPrimaryDisabled = isRegistration ? isSubmitting : isOwnProfile || isExchangeOffered

  const primaryButtonText = isRegistration
    ? isSubmitting
      ? 'Сохраняем…'
      : 'Готово'
    : isOwnProfile
      ? 'Это ваш навык'
      : isExchangeOffered
        ? 'Обмен предложен'
        : 'Предложить обмен'

  const primaryButtonClasses = isRegistration
    ? ''
    : isOwnProfile
      ? 'bg-gray-100 text-gray-400 cursor-not-allowed hover:bg-gray-100 border-gray-200'
      : isExchangeOffered
        ? 'bg-white text-gray-900 cursor-not-allowed hover:bg-white opacity-100 border-[#ABD27A] border-1'
        : 'bg-[#ABD27A] hover:bg-[#DEEBC5] text-gray-900 border-transparent'

  const iconButtonClass =
    'h-10 w-10 p-0 rounded-[12px] text-inherit hover:no-underline hover:bg-[var(--color-disabled)] transition-colors'

  return (
    <article className="flex flex-col gap-6 min-w-0 rounded-radius-lg bg-[var(--card)] px-13 pt-8 pb-10 max-md:p-[20px_12px]">
      {!isRegistration && (
        <div className="flex justify-end items-center gap-4">
          <Button
            variant="link"
            onClick={onLike}
            className={iconButtonClass}
            aria-label={isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}
          >
            <Heart className={cn('h-6 w-6', isLiked && 'fill-red-500 text-red-500')} />
          </Button>
          <Button variant="link" className={iconButtonClass} aria-label="Поделиться">
            <ShareIcon className="h-6 w-6" />
          </Button>
          <Button variant="link" className={iconButtonClass} aria-label="Больше">
            <MoreSquareIcon className="h-6 w-6" />
          </Button>
        </div>
      )}

      <div className="flex justify-between gap-13 min-w-0 max-md:flex-col max-md:gap-6">
        <div className="flex flex-col justify-between gap-13 max-w-99.75 min-w-0">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h1>{title}</h1>
              <p className="caption tracking-[0.02em]">{category}</p>
            </div>

            <p className="tracking-[0.02em]">{description}</p>
          </div>
          <div className={cn('grid gap-2', isRegistration ? 'grid-cols-2' : 'grid-cols-1')}>
            {isRegistration && (
              <Button
                variant="outline"
                className="min-h-12"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Редактировать
                <img src={`${import.meta.env.BASE_URL}assets/profile/edit.svg`}alt="Редактирование данных" />
              </Button>
            )}

            <Button
              variant="default"
              className={cn('min-h-12', primaryButtonClasses)}
              onClick={onSubmit}
              disabled={isPrimaryDisabled}
            >
              {!isRegistration && isExchangeOffered && <Clock className="w-5 h-5 text-gray-900" />}
              {primaryButtonText}
            </Button>
          </div>
        </div>

        {mainImage && (
          <div className="flex gap-6">
          <div className="max-h-81 max-w-81 shrink-0">
            <button
              type="button"
              onClick={() => setSwiperIndex(0)}
              className="block h-full w-full cursor-pointer"
              aria-label={`Открыть галерею изображений навыка ${title}`}
            >
              <img
                src={mainImage}
                alt={`Главное изображение навыка ${title}`}
                className="h-full w-full rounded-radius-lg object-cover"
              />
            </button>
          </div>

          {thumbnails.length > 0 && (
            <div className="flex flex-col gap-6">
              {thumbnails.map((thumbnail, index) => {
                const isLast = index === thumbnails.length - 1
                const showOverlay = isLast && extraCount > 0

                return (
                  <button
                    type="button"
                    key={thumbnail}
                    onClick={() => setSwiperIndex(index + 1)}
                    className="relative cursor-pointer"
                    aria-label={`Открыть галерею изображений навыка ${title}, фото ${index + 1}`}
                  >
                    <img
                      src={thumbnail}
                      alt={`Изображение навыка ${title}, фото ${index + 1}`}
                      className={cn(
                        'h-23 w-23 rounded-radius-lg object-cover',
                        showOverlay && 'opacity-[50%]',
                      )}
                    />
                    {showOverlay && (
                      <div className="absolute inset-0 flex items-center justify-center text-[#253017]">
                        +{extraCount}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>
        )}
      </div>

      <Dialog open={swiperIndex !== null} onOpenChange={(open) => !open && setSwiperIndex(null)}>
        <DialogContent
          overlayClassName="bg-black/60"
          className="w-[500px] max-w-[500px] sm:max-w-[500px] rounded-radius-lg bg-white p-6 shadow-xl ring-1 ring-foreground/10"
        >
          <GallerySwiper images={imageUrls} initialIndex={swiperIndex ?? 0} />
        </DialogContent>
      </Dialog>
    </article>
  )
}

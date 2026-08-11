import { useEffect, useState } from 'react'
import { Button } from '@/shared/ui/button'
import { Dialog, DialogContent } from '@/shared/ui/dialog'
import { GallerySwiper } from '@/components/swiper'
import { cn } from '@/shared/lib/utils'

const likeIcon = '/assets/skill-card/icons/like.svg'
const shareIcon = '/assets/skill-card/icons/share.svg'
const moreIcon = '/assets/skill-card/icons/more-square.svg'

type SkillCardProps = {
  title: string
  category: string
  description: string
  images?: File[]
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
  onSubmit,
  isRegistration,
  isSubmitting,
  onClose
}: SkillCardProps) {
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const [swiperIndex, setSwiperIndex] = useState<number | null>(null)

  useEffect(() => {
    if (!images || images.length === 0) {
      return
    }

    const urls = images.map((image) => URL.createObjectURL(image))
    setImageUrls(urls)

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [images])

  const [mainImage, ...restImages] = imageUrls
  const thumbnails = restImages.slice(0, 3)
  const extraCount = imageUrls.length - 4
  return (
    <article className="flex flex-col gap-6 pt-8 pb-10 px-13 bg-white rounded-radius-lg overflow-hidden">
      {!isRegistration && (
        <div className="flex justify-end gap-4">
          <Button variant="link" className="h-6 w-6 p-0" aria-label="В избранное">
            <img src={likeIcon} alt="" aria-hidden="true" />
          </Button>
          <Button variant="link" className="p-0 h-6" aria-label="Поделиться">
            <img src={shareIcon} alt="" aria-hidden="true" />
          </Button>
          <Button variant="link" className="p-0 h-6" aria-label="Дополнительно">
            <img src={moreIcon} alt="" aria-hidden="true" />
          </Button>
        </div>
      )}

      <div className="flex justify-between">
        <div className="flex flex-col justify-between gap-13 max-w-99.75">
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
                <img src="/assets/profile/edit.svg" alt="Редактирование данных" />
              </Button>
            )}

            <Button
              variant="default"
              className="min-h-12"
              onClick={onSubmit}
              disabled={isSubmitting}
            >
              {isRegistration ? (isSubmitting ? 'Сохраняем…' : 'Готово') : 'Предложить обмен'}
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

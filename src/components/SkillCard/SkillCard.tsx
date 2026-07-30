import { Button } from '@/shared/ui/button'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import './SkillCard.css'

import shareicon from '@/shared/assets/icons/share.svg'
import moreicon from '@/shared/assets/icons/more-square.svg'

type SkillImage = {
  src: string
}

type SkillCardProps = {
  title: string
  category: string
  description: string
  images: readonly SkillImage[]
  isFavorite: boolean
  onToggleFavorite: () => void
  onTrade: () => void
}

export function SkillCard({
  title,
  description,
  category,
  images,
  isFavorite,
  onToggleFavorite,
  onTrade,
}: SkillCardProps) {
  const visibleThumbs = 3
  const hiddenCount = Math.max(images.length - visibleThumbs, 0)

  return (
    <article className="flex flex-col gap-6 pt-8 pb-10 px-13 bg-white rounded-radius-lg overflow-hidden">
      <div className="flex justify-end gap-4">
        <Button
          variant="link"
          className="h-6 w-6 p-0"
          aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
          aria-pressed={isFavorite}
          onClick={onToggleFavorite}
        >
          <svg
            className="size-6"
            viewBox="0 0 24 24"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isFavorite ? (
              <path
                d="M12 20.9535C11.7116 20.9535 11.4326 20.9163 11.2 20.8326C7.64651 19.614 2 15.2884 2 8.89767C2 5.64186 4.63256 3 7.86977 3C9.44186 3 10.9116 3.61395 12 4.71163C13.0884 3.61395 14.5581 3 16.1302 3C19.3674 3 22 5.65116 22 8.89767C22 15.2977 16.3535 19.614 12.8 20.8326C12.5674 20.9163 12.2884 20.9535 12 20.9535Z"
                fill="currentColor"
                className="text-accent"
              />
            ) : (
              <path
                d="M12 20.9535C11.7116 20.9535 11.4326 20.9163 11.2 20.8326C7.64651 19.614 2 15.2884 2 8.89767C2 5.64186 4.63256 3 7.86977 3C9.44186 3 10.9116 3.61395 12 4.71163C13.0884 3.61395 14.5581 3 16.1302 3C19.3674 3 22 5.65116 22 8.89767C22 15.2977 16.3535 19.614 12.8 20.8326C12.5674 20.9163 12.2884 20.9535 12 20.9535ZM7.86977 4.39535C5.40465 4.39535 3.39535 6.41395 3.39535 8.89767C3.39535 15.2512 9.50698 18.786 11.6558 19.5209C11.8233 19.5767 12.186 19.5767 12.3535 19.5209C14.493 18.786 20.614 15.2605 20.614 8.89767C20.614 6.41395 18.6047 4.39535 16.1395 4.39535C14.7256 4.39535 13.414 5.05581 12.5674 6.2C12.307 6.55349 11.7116 6.55349 11.4512 6.2C10.586 5.04651 9.28372 4.39535 7.86977 4.39535Z"
                fill="currentColor"
                className="text-foreground"
              />
            )}
          </svg>
        </Button>
        <Button variant="link" className="p-0 h-6" aria-label="Поделиться">
          <img src={shareicon} alt="" />
        </Button>
        <Button variant="link" className="p-0 h-6" aria-label="Дополнительно">
          <img src={moreicon} alt="" />
        </Button>
      </div>

      <div className="flex justify-between">
        <div className="flex flex-col justify-between max-w-99.75">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h1>{title}</h1>
              <p className="caption tracking-[0.02em]">{category}</p>
            </div>

            <p className="tracking-[0.02em]">{description}</p>
          </div>

          <Button variant="default" className="min-h-12" onClick={onTrade}>
            Предложить обмен
          </Button>
        </div>

        <div className="flex gap-6">
          <Swiper
            modules={[Navigation]}
            navigation
            className="skill-gallery h-81 w-81 shrink-0 overflow-hidden rounded-radius-lg"
          >
            {images.map((image, index) => (
              <SwiperSlide key={`${image.src}-${index}`}>
                <img src={image.src} alt="" className="h-full w-full object-cover" />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex flex-col gap-6">
            {images.slice(0, visibleThumbs).map((image, index) => (
              <div key={`${image.src}-${index}`} className="relative h-23 w-23">
                <img
                  src={image.src}
                  alt=""
                  className="h-full w-full rounded-radius-lg object-cover"
                />

                {index === visibleThumbs - 1 && hiddenCount > 0 && (
                  <span className="absolute inset-0 grid place-items-center rounded-radius-lg bg-white/50 text-lg font-medium text-foreground">
                    +{hiddenCount}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

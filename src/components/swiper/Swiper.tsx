import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import Arrow from '@/components/swiper/icons/chevron-right.svg?react'
import { useRef, useState } from 'react'

type GallerySwiperProps = {
  images: string[]
  initialIndex: number
}

export const GallerySwiper = ({ images, initialIndex = 0 }: GallerySwiperProps) => {
  const prevArrowRef = useRef<HTMLButtonElement>(null)
  const nextArrowRef = useRef<HTMLButtonElement>(null)
  const [activeIndex, setActiveIndex] = useState(Math.min(initialIndex, images.length - 1))

  if (images.length === 0) return null

  const previewImages = []
  const imagesLength = images.length
  const countInPreview = 3
  const countExcess = imagesLength - countInPreview - 1

  for (let i = 1; i <= countInPreview; i++) {
    const currentInd = (activeIndex + i) % imagesLength
    const needExcess = countExcess > 0 && i === countInPreview
    const needDisplay = imagesLength > i
    if (needDisplay)
      previewImages.push(
        <div key={`preview[${i}]`} className="relative h-image-s w-image-s">
          {needExcess && (
            <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
              <span className="text-foreground tracking-[-0.11em]">+ {countExcess}</span>
            </div>
          )}
          <img
            className="rounded-radius-lg h-full w-full object-cover"
            alt={`Превью навыка, фото ${currentInd + 1}`}
            src={images[currentInd]}
          ></img>
        </div>,
      )
  }

  return (
    <div className="flex gap-6">
      <Swiper
        direction="horizontal"
        loop
        modules={[Navigation]}
        initialSlide={Math.min(initialIndex, images.length - 1)}
        onBeforeInit={(swiper) => {
          if (swiper.params.navigation) {
            swiper.params.navigation.prevEl = prevArrowRef.current
            swiper.params.navigation.nextEl = nextArrowRef.current
          }
          swiper.navigation.init()
          swiper.navigation.update()
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-image-l w-image-l rounded-xl"
      >
        {images.map((imageURL, ind) => (
          <SwiperSlide key={`slide[${ind}]`}>
            <img
              src={imageURL}
              alt={`Изображение навыка, фото ${ind + 1}`}
              className="rounded-radius-lg h-full w-full object-cover"
            />
          </SwiperSlide>
        ))}
        <button
          ref={prevArrowRef}
          className="swiper-button-prev
            flex items-center justify-center
            rounded-full
            bg-muted
            !text-muted-foreground
            !left-4
            [--swiper-navigation-size:32px]"
        >
          <Arrow className="!h-[11px]" />
        </button>
        <button
          ref={nextArrowRef}
          className="swiper-button-next
            flex items-center justify-center
            rounded-full
            bg-muted
            !text-muted-foreground
            !right-4
            [--swiper-navigation-size:32px]"
        >
          <Arrow className="!h-[11px] rotate-180" />
        </button>
      </Swiper>
      <div className="flex flex-col gap-6">{previewImages}</div>
    </div>
  )
}

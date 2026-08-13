import { SwiperSlide } from 'swiper/react'
import { AppSwiper } from '@/shared/ui/swiper'
import { useState } from 'react'

type GallerySwiperProps = {
  images: string[]
  initialIndex?: number
}

export const GallerySwiper = ({ images, initialIndex = 0 }: GallerySwiperProps) => {
  const [activeIndex, setActiveIndex] = useState(Math.min(initialIndex, Math.max(0, images.length - 1)))

  if (images.length === 0) {
    return (
      <div className="flex h-image-l w-image-l items-center justify-center rounded-xl bg-muted border border-dashed border-muted-foreground/50">
        <span className="text-sm text-muted-foreground">Изображения отсутствуют</span>
      </div>
    )
  }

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
            <div className="absolute inset-0 bg-white/90 flex items-center justify-center">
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
      <AppSwiper
        direction="horizontal"
        loop
        initialSlide={Math.min(initialIndex, images.length - 1)}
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
      </AppSwiper>
      <div className="flex flex-col gap-6">{previewImages}</div>
    </div>
  )
}

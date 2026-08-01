import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import './index.css'
import Arrow from '@/components/swiper/icons/chevron-right.svg?react'
import { useRef } from 'react'

type gallerySwiperProps = {
  images: string[]
  index?: number
}

export const GallerySwiper = ({ images, index }: gallerySwiperProps) => {
  const prevArrowRef = useRef<HTMLButtonElement>(null)
  const nextArrowRef = useRef<HTMLButtonElement>(null)
  return (
    <Swiper
      direction="horizontal"
      loop
      modules={[Navigation]}
      navigation={{ prevEl: prevArrowRef.current, nextEl: nextArrowRef.current }}
      initialSlide={Math.min(index ?? 0, images.length - 1)}
      onBeforeInit={(swiper) => {
        swiper.params.navigation.prevEl = prevArrowRef.current
        swiper.params.navigation.nextEl = nextArrowRef.current
        swiper.navigation.init()
        swiper.navigation.update()
      }}
      className="w-[324px] h-[324px] rounded-xl"
    >
      {images.map((imageURL, i) => (
        <SwiperSlide key={i}>
          <img src={imageURL} alt="" className="h-full w-full object-cover" />
        </SwiperSlide>
      ))}
      <button ref={prevArrowRef} className="swiper-button-prev">
        <Arrow />
      </button>
      <button ref={nextArrowRef} className="swiper-button-next">
        <Arrow className="rotate-180" />
      </button>
    </Swiper>
  )
}

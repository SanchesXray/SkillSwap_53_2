import { ReactNode, useRef } from 'react'
import { Swiper, SwiperProps } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import Arrow from '@/components/swiper/icons/chevron-right.svg?react' 

interface AppSwiperProps extends SwiperProps {
  children: ReactNode;
}

export const AppSwiper = ({ children, ...props }: AppSwiperProps) => {
  const prevArrowRef = useRef<HTMLButtonElement>(null)
  const nextArrowRef = useRef<HTMLButtonElement>(null)

  return (
    <Swiper
      modules={[Navigation]}
      onBeforeInit={(swiper) => {
        if (swiper.params.navigation) {
          swiper.params.navigation.prevEl = prevArrowRef.current
          swiper.params.navigation.nextEl = nextArrowRef.current
        }
        swiper.navigation.init()
        swiper.navigation.update()
        
        if (props.onBeforeInit) {
          props.onBeforeInit(swiper);
        }
      }}
      {...props}
    >
      {children}
      
      {/* Кнопка "Назад" */}
      <button
        ref={prevArrowRef}
        className="swiper-button-prev flex items-center justify-center rounded-full bg-muted !text-muted-foreground !left-4 [--swiper-navigation-size:32px]"
      >
        <Arrow className="!h-[11px]" />
      </button>
      
      {/* Кнопка "Вперед" */}
      <button
        ref={nextArrowRef}
        className="swiper-button-next flex items-center justify-center rounded-full bg-muted !text-muted-foreground !right-4 [--swiper-navigation-size:32px]"
      >
        <Arrow className="!h-[11px] rotate-180" />
      </button>
    </Swiper>
  )
}

import { ReactNode } from 'react'

export type SkillDescriptionAndGalleryProps = {
  description: ReactNode
  gallery: ReactNode
}

export const SkillDescriptionAndGallery = ({
  description,
  gallery,
}: SkillDescriptionAndGalleryProps) => {
  return (
    <div className="flex flex-1 justify-between items-stretch gap-[45px] w-full min-w-0 max-md:flex-col max-md:gap-6">
      {description}
      {gallery}
    </div>
  )
}
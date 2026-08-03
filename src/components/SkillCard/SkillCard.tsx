import { Button } from '@/shared/ui/button'

import likeIcon from '/assets/skill-card/icons/like.svg'
import shareIcon from '/assets/skill-card/icons/share.svg'
import moreIcon from '/assets/skill-card/icons/more-square.svg'

type SkillCardProps = {
  title: string
  category: string
  description: string
  onTrade: () => void
}

export function SkillCard({ title, description, category, onTrade }: SkillCardProps) {
  return (
    <article className="flex flex-col gap-6 pt-8 pb-10 px-13 bg-white rounded-radius-lg overflow-hidden">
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
          <div className="max-h-81 max-w-81 shrink-0">
            <img
              src="/assets/skill-card/images/Main.png"
              alt={`Главное изображение навыка ${title}`}
              className="h-full w-full rounded-radius-lg object-cover"
            />
          </div>

          <div className="flex flex-col gap-6">
            <img
              src="/assets/skill-card/images/1.png"
              alt={`Изображение навыка ${title}, фото 1`}
              className="h-23 w-23 rounded-radius-lg object-cover"
            />
            <img
              src="/assets/skill-card/images/2.png"
              alt={`Изображение навыка ${title}, фото 2`}
              className="h-23 w-23 rounded-radius-lg object-cover"
            />
            <img
              src="/assets/skill-card/images/3.png"
              alt={`Изображение навыка ${title}, фото 3`}
              className="h-23 w-23 rounded-radius-lg object-cover"
            />
          </div>
        </div>
      </div>
    </article>
  )
}

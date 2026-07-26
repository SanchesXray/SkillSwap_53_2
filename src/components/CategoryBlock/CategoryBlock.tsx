import { Category } from '@/shared/types'
import { FC } from 'react'

type categoryBlockProps = {
  category: Category
}

export const CategoryBlock: FC<categoryBlockProps> = ({ category }) => {
  return (
    <div
      className="flex flex-row gap-3"
      style={{ '--category-color': category.color } as React.CSSProperties}
    >
      <div className="flex items-center justify-center size-[40px] rounded-full bg-[var(--category-color)]">
        <img
        className="w-6 h-6 object-contain"
        src={category.icon}
        alt={category.label} />
      </div>
      <div className="flex flex-col gap-3">
        <h2>{category.label}</h2>
        <ul className="flex flex-col gap-3">
          {category.subCategoryList.map((item) => {
            return <li key={item.id}> {item.label} </li>
          })}
        </ul>
      </div>
    </div>
  )
}

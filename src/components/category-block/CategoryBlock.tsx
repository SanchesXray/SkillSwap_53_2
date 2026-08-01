import { Category } from '@/shared/types'
import { FC } from 'react'
import { useAppSelector } from '@/store/hooks'
import { selectSubCategoriesByCategoryId } from '@/entities/subCategories/model/subCategoriesSlice'

type categoryBlockProps = {
  category: Category
}

export const CategoryBlock: FC<categoryBlockProps> = ({ category }) => {
  console.log(category)
  const subCategoryList = useAppSelector((state) =>
    selectSubCategoriesByCategoryId(state, category.id),
  )
  return (
    <div
      className="flex flex-row gap-3"
      style={{ '--category-color': category.color } as React.CSSProperties}
    >
      <div className="flex items-center justify-center size-[40px] rounded-full bg-[var(--category-color)]">
        <img className="w-6 h-6 object-contain" src={category.icon} alt={category.title} />
      </div>
      <div className="flex flex-col gap-3">
        <h2>{category.title}</h2>
        <ul className="flex flex-col gap-3">
          {subCategoryList?.map((item) => {
            return <li key={`lalala-${item.id}`}> {item.name} </li>
          })}
        </ul>
      </div>
    </div>
  )
}

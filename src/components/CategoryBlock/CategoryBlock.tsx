import { Category } from '@/shared/types'
import { FC, useEffect } from 'react'
import { useAppDispatch } from '@/store/hooks'
import { useAppSelector } from '@/store/hooks'
import {
  getSubCategories,
  selectSubCategoriesByCategoryId,
} from '@/entities/subCategories/model/subCategoriesSlice'

type categoryBlockProps = {
  category: Category
}

export const CategoryBlock: FC<categoryBlockProps> = ({ category }) => {
  const dispatch = useAppDispatch()
  useEffect(() => {
    dispatch(getSubCategories())
  },[dispatch])

  const subCategoryList = useAppSelector((state) =>
    selectSubCategoriesByCategoryId(state, category.id),
  )
  return (
    <div
      className="flex flex-row gap-3"
      style={{ '--category-color': category.color } as React.CSSProperties}
    >
      <div className="flex items-center justify-center size-[40px] rounded-full bg-[var(--category-color)]">
        <img className="w-6 h-6 object-contain" src={category.icon} alt={category.label} />
      </div>
      <div className="flex flex-col gap-3">
        <h2>{category.label}</h2>
        <ul className="flex flex-col gap-3">
          {subCategoryList?.map((item) => {
            return <li key={item.id}> {item.label} </li>
          })}
        </ul>
      </div>
    </div>
  )
}

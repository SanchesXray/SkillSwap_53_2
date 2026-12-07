import { Filters } from '@/shared/types'

type TFilterItemProps = {
  filters: Filters
  onResetFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void
}

export function FilterItem({ filters, onResetFilter }: TFilterItemProps) {
  const allActiveFilters: { label: string; key: keyof Filters; value: string | string[] }[] = [] //массив объектов с данными полями

  if (filters.query.trim()) {
    allActiveFilters.push({ label: `Навык: ${filters.query}`, key: 'query', value: '' })
  }

  if (filters.role !== 'all') {
    //если пользователь что-то выбрал, добавляем объект в массив
    const roleName = filters.role === 'learn' ? 'Хочу научиться' : 'Могу научить'
    allActiveFilters.push({ label: roleName, key: 'role', value: 'all' }) //value: "all" - нужно для сброса при клике на крестик
  }

  if (filters.gender !== 'any') {
    const genderName = filters.gender === 'female' ? 'Женский' : 'Мужской'
    allActiveFilters.push({ label: genderName, key: 'gender', value: 'any' })
  }

  filters.categories.forEach((item) => {
    //для каждой выбранной категории создается отдельная плашка
    allActiveFilters.push({
      label: item,
      key: 'categories',
      value: filters.categories.filter((categoryItem) => categoryItem !== item), //для сброса при клике на крестик, удалится из массива
    })
  })

  filters.cities.forEach((item) => {
    allActiveFilters.push({
      label: item,
      key: 'cities',
      value: filters.cities.filter((cityItem) => cityItem !== item),
    })
  })

  if (allActiveFilters.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-3">
      {allActiveFilters.map((item, index) => (
        <div key={index} className="flex items-center gap-1 px-3 py-2 bg-[var(--card)] rounded-lg">
          <span>{item.label}</span>
          <button
            type="button"
            onClick={() => onResetFilter(item.key, item.value as Filters[typeof item.key])}
            className="ml-1 text-[var(--accent-foreground)]"
          >
            <img src={`${import.meta.env.BASE_URL}assets/filters/cross.svg`}alt="кнопка сбросить фильтр" />
          </button>
        </div>
      ))}
    </div>
  )
}

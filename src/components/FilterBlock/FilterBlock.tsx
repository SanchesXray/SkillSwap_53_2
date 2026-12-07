'use client'

import { Label } from '@/shared/ui/label'
import { RadioGroup, RadioGroupItem } from '@/shared/ui/radio-group'
import { Checkbox } from '@/shared/ui/checkbox'
import { useState, useEffect } from 'react'
import { getCategories, getCities } from '@/api/userApi'
import type { Category, City, Filters, GenderOption, RoleOption } from '@/shared/types'

type TFilterBlockProps = {
  filters: Filters,
  onUpdateFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
}

export function FilterBlock({filters, onUpdateFilter}: TFilterBlockProps) {
  
  const [openCategories, setOpenCategories] = useState<string[]>([])

  const [isCitiesExpanded, setIsCitiesExpanded] = useState<boolean>(false)
 
  const [cities, setCities] = useState<City[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [citiesData, categoriesData] = await Promise.all([getCities(), getCategories()])

        setCities(citiesData)
        setCategories(categoriesData)
      } catch (e) {
        console.error(e)
        setError('Не удалось загрузить данные фильтров')
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]))
  }

  /**
   * обработчик, вызывается по клику на чекбоксы подкатегорий и отслеживает их. Обновляет массив выбранных категорий (добавляя или удаляя одну подкатегорию), onUpdateFilter передает его в CatalogPage.
   * при выборе чекбокса добавляет подкатегорию (name) в массив, при снятии - удаляет
   * @param name - название подкатегории
   * @param checked - новое состояние чекбокса после клика
   */
  const handleSubcategoryChange = (name: string, checked: boolean) => {
    const selectedCategories = checked ? [...filters.categories, name] : filters.categories.filter(item => item !== name);
    onUpdateFilter('categories', selectedCategories)
  }

  /**
   * обработчик, вызывается по клику на чебокс категорий, выбирает все подкатегории. Обновляет массив выбранных категорий, onUpdateFilter передает его в CatalogPage.
   * при включенном чекбоксе - создается новый массив из уже выбранных подкатегорий (filters.categories) и все подкатегории (subNames).
   * Set - удалит дубликаты (т.к. до целой категории могут быть уже выбраны отдельные подкатегории), и сразу же преобразуется обратно в массив.
   * при выключенном чекбоксе удаляются все подкатегории данной категории. 
   * @param category - объект категории (со всеми подкатегориями)
   * @param checked - новое состояние чекбокса
   */
  const handleCategoryChange = (category: Category, checked: boolean) => {
    const subNames = category.subcategories.map((sub) => sub.name)
    const selectedCategories = checked ? [...new Set([...filters.categories, ...subNames])] : filters.categories.filter(item => !subNames.includes(item))
    onUpdateFilter('categories', selectedCategories)
  }

  /**
   * по аналогии с handleSubcategoryChange
   * @param name - название города
   * @param checked - новое состояние чекбокса
   */
  const handleCitiesChange = (name: string, checked: boolean) => {
    const selectedCities = checked ? [...filters.cities, name] : filters.cities.filter(item => item !== name)
    onUpdateFilter('cities', selectedCities);
  }

  const toggleCitiesExpand = () => {
    setIsCitiesExpanded((prev) => !prev)
  }

  if (isLoading) {
    return <div className="p-4">Загрузка фильтров...</div>
  }

  if (error) {
    return <div className="p-4 text-red-500">{error}</div>
  }

  const displayedCities = isCitiesExpanded ? cities : cities.slice(0, 5)

  const activeFiltersCount = (filters.role !== 'all' ? 1 : 0) + (filters.gender !== "any" ? 1 : 0) + filters.categories.length + filters.cities.length;
  const handleResetAllFilters = () => {
    onUpdateFilter('role', 'all')
    onUpdateFilter('gender', 'any');
    onUpdateFilter('categories', []);
    onUpdateFilter('cities', [])
  }
  return (
    <div className="mb-16 p-6 bg-white w-[324px] ml-9">
      <div className='flex justify-between items-center mb-6'>
      <h2 className="text-xl text-[#253017]">Фильтры {activeFiltersCount > 0 && (
        <span>{`(${activeFiltersCount})`}</span>
      ) }</h2>
      {activeFiltersCount > 0 && (
        <button type='button' onClick={handleResetAllFilters} className='flex items-center gap-2 text-[var(--ring)]'>Сбросить<img src='/assets/filters/cross-reset.svg' alt='Сбросить все фильтры'/></button>
      )}
      
      </div>
      <div className="grid grid-cols-1 gap-8">
        <div>
          <Label className="block text-sm font-medium mb-3 text-[#253017]">Роль</Label>
          <RadioGroup
            value={filters.role}
            onValueChange={(v) => onUpdateFilter("role", v as RoleOption)}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center cursor-pointer">
              <RadioGroupItem value="all" id="role-all" />
              <Label htmlFor="role-all" className="ml-2.5 font-normal">
                Всё
              </Label>
            </div>
            <div className="flex items-center cursor-pointer">
              <RadioGroupItem value="learn" id="role-learn" />
              <Label htmlFor="role-learn" className="ml-2.5 font-normal">
                Хочу научиться
              </Label>
            </div>
            <div className="flex items-center cursor-pointer">
              <RadioGroupItem value="teach" id="role-teach" />
              <Label htmlFor="role-teach" className="ml-2.5 font-normal">
                Могу научить
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label className="block font-medium mb-3 text-[#253017]">Навыки</Label>

          {categories.map((category) => {
            const isOpen = openCategories.includes(category.id)
            const categorySubs = category.subcategories
            const hasSelectedSub = categorySubs.some((sub) =>
              filters.categories.includes(sub.name),
            )
            const isFullySelected =
              categorySubs.length > 0 &&
              categorySubs.every((sub) => filters.categories.includes(sub.name))
            const categoryCheckboxId = `category-${category.id}`

            return (
              <div key={`category-${category.id}`} className="mb-2 last:mb-0 text-sm">
                <div className="flex items-center justify-between w-full group">
                  <div className="flex items-center">
                    <Checkbox
                      id={categoryCheckboxId}
                      checked={isFullySelected}
                      indeterminate={hasSelectedSub && !isFullySelected}
                      onCheckedChange={(checked) => handleCategoryChange(category, checked)}
                      className={`w-4 h-4 mr-3 ${
                        isFullySelected || hasSelectedSub
                          ? 'bg-[#ABD27A] border-[#ABD27A]'
                          : 'bg-white border-black'
                      }`}
                      style={{
                        color: isFullySelected || hasSelectedSub ? '#ffffff' : undefined,
                      }}
                    />
                    <span
                      onClick={() => toggleCategory(category.id)}
                      className="cursor-pointer"
                    >
                      {category.title}
                    </span>
                  </div>

                  <img
                    src={`${import.meta.env.BASE_URL}assets/Vector.svg`}
                    alt="Развернуть категорию"
                    width={16}
                    height={8}
                    className="block cursor-pointer"
                    onClick={() => toggleCategory(category.id)}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.3s ease',
                    }}
                  />
                </div>

                {isOpen && (
                  <div className="mt-3 pl-6 space-y-2">
                    {categorySubs.map((sub) => {
                      const subId = `sub-${sub.id}`
                      const isChecked = filters.categories.includes(sub.name)

                      return (
                        <div key={subId} className="flex items-center cursor-pointer">
                          <Checkbox
                            id={subId}
                            checked={isChecked}
                            onCheckedChange={(checked) =>
                              handleSubcategoryChange(sub.name, checked)
                            }
                            className={`w-4 h-4 mr-2.5 ${
                              isChecked ? 'bg-[#ABD27A] border-[#ABD27A]' : 'bg-white border-black'
                            } transition-colors duration-200`}
                            style={{
                              color: isChecked ? '#ffffff' : undefined,
                            }}
                          />
                          <Label htmlFor={subId} className="text-sm font-normal">
                            {sub.name}
                          </Label>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}

          <div className="mt-2 flex items-center gap-1.5 text-[#508826] text-sm cursor-pointer">
            <span>Все категории</span>
            <img src={`${import.meta.env.BASE_URL}assets/Vector.svg`}alt="Стрелка" width={16} height={8} className="block" />
          </div>
        </div>

        <div>
          <Label className="block text-sm font-medium mb-3 text-[#253017]">Пол автора</Label>
          <RadioGroup
            value={filters.gender}
            onValueChange={(v) => onUpdateFilter("gender", v as GenderOption)}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center cursor-pointer">
              <RadioGroupItem value="any" id="gender-any" />
              <Label htmlFor="gender-any" className="ml-2.5 font-normal">
                Не имеет значения
              </Label>
            </div>
            <div className="flex items-center cursor-pointer">
              <RadioGroupItem value="male" id="gender-male" />
              <Label htmlFor="gender-male" className="ml-2.5 font-normal">
                Мужской
              </Label>
            </div>
            <div className="flex items-center cursor-pointer">
              <RadioGroupItem value="female" id="gender-female" />
              <Label htmlFor="gender-female" className="ml-2.5 font-normal">
                Женский
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label className="block text-sm font-medium mb-3 text-[#253017]">Город</Label>

          <div className="grid grid-cols-1 gap-2">
            {displayedCities.map((city) => {
              const isChecked = filters.cities.includes(city.name)

              return (
                <div key={city.id} className="flex items-center cursor-pointer">
                  <Checkbox
                    id={`city-${city.id}`}
                    checked={isChecked}
                    onCheckedChange={(checked) => handleCitiesChange(city.name, checked)}
                    className="w-4 h-4 mr-2.5"
                  />
                  <Label htmlFor={`city-${city.id}`} className="text-sm font-normal">
                    {city.name}
                  </Label>
                </div>
              )
            })}
          </div>

          <button
            type="button"
            onClick={toggleCitiesExpand}
            className="mt-2 inline-flex items-center gap-1.5 text-[#508826] text-sm cursor-pointer"
          >
            <span>Все города</span>
            <img
              src={`${import.meta.env.BASE_URL}assets/Vector.svg`}
              alt="Развернуть города"
              width={16}
              height={8}
              className="block transition-transform duration-200"
              style={{
                transform: isCitiesExpanded ? 'rotate(180deg)' : 'none',
              }}
            />
          </button>
        </div>
      </div>
    </div>
  )
}

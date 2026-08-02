'use client'

import { Label } from '@/shared/ui/label'
import { RadioGroup, RadioGroupItem } from '@/shared/ui/radio-group'
import { Checkbox } from '@/shared/ui/checkbox'
import { useState, useEffect } from 'react'
import { getCategories, getCities } from '@/api/userApi'
import type { Category, City } from '@/shared/types'

type RoleOption = 'all' | 'learn' | 'teach'
type GenderOption = 'any' | 'male' | 'female'

export function FilterBlock() {
  const [role, setRole] = useState<RoleOption>('all')
  const [gender, setGender] = useState<GenderOption>('any')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedCities, setSelectedCities] = useState<string[]>([])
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

  const handleSubcategoryChange = (name: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories((prev) => [...prev, name])
    } else {
      setSelectedCategories((prev) => prev.filter((l) => l !== name))
    }
  }

  const handleCategoryChange = (category: Category, checked: boolean) => {
    const subNames = category.subcategories.map((sub) => sub.name)

    setSelectedCategories((prev) =>
      checked
        ? [...prev, ...subNames.filter((name) => !prev.includes(name))]
        : prev.filter((name) => !subNames.includes(name)),
    )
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

  return (
    <div className="mb-16 p-6 bg-white w-[324px] ml-9">
      <h2 className="text-xl mb-6 text-[#253017]">Фильтры</h2>

      <div className="grid grid-cols-1 gap-8">
        <div>
          <Label className="block text-sm font-medium mb-3 text-[#253017]">Роль</Label>
          <RadioGroup
            value={role}
            onValueChange={(v) => setRole(v as typeof role)}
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
              selectedCategories.includes(sub.name),
            )
            const isFullySelected =
              categorySubs.length > 0 &&
              categorySubs.every((sub) => selectedCategories.includes(sub.name))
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
                    src="/assets/Vector.svg"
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
                      const isChecked = selectedCategories.includes(sub.name)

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
            <img src="/assets/Vector.svg" alt="Стрелка" width={16} height={8} className="block" />
          </div>
        </div>

        <div>
          <Label className="block text-sm font-medium mb-3 text-[#253017]">Пол автора</Label>
          <RadioGroup
            value={gender}
            onValueChange={(v) => setGender(v as typeof gender)}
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
              const isChecked = selectedCities.includes(city.name)

              return (
                <div key={city.id} className="flex items-center cursor-pointer">
                  <Checkbox
                    id={`city-${city.id}`}
                    checked={isChecked}
                    onCheckedChange={(checked) => {
                      setSelectedCities((prev) =>
                        checked ? [...prev, city.name] : prev.filter((n) => n !== city.name),
                      )
                    }}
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
              src="/assets/Vector.svg"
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

'use client'

import { Label } from '@/shared/ui/label'
import { RadioGroup, RadioGroupItem } from '@/shared/ui/radio-group'
import { Checkbox } from '@/shared/ui/checkbox'
import { useState, useEffect } from 'react'

interface City {
  id: number
  name: string
}

interface Category {
  id: number
  icon: string
  color: string
  label: string
}

interface SubCategory {
  id: number
  label: string
  categoryId: number
}

type RoleOption = 'all' | 'learn' | 'teach'
type GenderOption = 'any' | 'male' | 'female'

export function FilterBlock() {
  const [role, setRole] = useState<RoleOption>('all')
  const [gender, setGender] = useState<GenderOption>('any')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [openCategories, setOpenCategories] = useState<number[]>([])

  const [isCitiesExpanded, setIsCitiesExpanded] = useState<boolean>(false)

  const [cities, setCities] = useState<City[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [subCategories, setSubCategories] = useState<SubCategory[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [citiesRes, categoriesRes, subCategoriesRes] = await Promise.all([
          fetch('/db/city.json'),
          fetch('/db/categories.json'),
          fetch('/db/subCategories.json'),
        ])

        if (!citiesRes.ok || !categoriesRes.ok || !subCategoriesRes.ok) {
          throw new Error('Не удалось загрузить данные фильтра')
        }

        const citiesData = await citiesRes.json()
        const categoriesData = await categoriesRes.json()
        const subCategoriesData = await subCategoriesRes.json()

        setCities(citiesData)
        setCategories(categoriesData)
        setSubCategories(subCategoriesData)
      } catch (e) {
        console.error(e)
        setError('Не удалось загрузить данные фильтров')
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  const toggleCategory = (id: number) => {
    setOpenCategories((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]))
  }

  const handleSubcategoryChange = (label: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories((prev) => [...prev, label])
    } else {
      setSelectedCategories((prev) => prev.filter((l) => l !== label))
    }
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
            const categorySubs = subCategories.filter((sub) => sub.categoryId === category.id)
            const hasSelectedSub = categorySubs.some((sub) =>
              selectedCategories.includes(sub.label),
            )

            return (
              <div key={`category-${category.id}`} className="mb-2 last:mb-0 text-sm">
                <div
                  onClick={() => toggleCategory(category.id)}
                  className="flex items-center justify-between w-full cursor-pointer group"
                >
                  <div className="flex items-center">
                    <div
                      className={`flex h-4 w-4 rounded-[4px] items-center justify-center mr-3 transition-all duration-200 ${
                        hasSelectedSub ? 'bg-[#ABD27A] text-white' : 'bg-white border border-black'
                      }`}
                    >
                      {hasSelectedSub && (
                        <svg
                          width="10"
                          height="2"
                          viewBox="0 0 10 2"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect x="0" y="0" width="10" height="2" fill="currentColor" />
                        </svg>
                      )}
                    </div>
                    <span>{category.label}</span>
                  </div>

                  <img
                    src="/assets/Vector.svg"
                    alt="Развернуть категорию"
                    width={16}
                    height={8}
                    className="block"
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
                      const isChecked = selectedCategories.includes(sub.label)

                      return (
                        <div key={subId} className="flex items-center cursor-pointer">
                          <Checkbox
                            id={subId}
                            checked={isChecked}
                            onCheckedChange={(checked) =>
                              handleSubcategoryChange(sub.label, checked)
                            }
                            className={`w-4 h-4 mr-2.5 ${
                              isChecked ? 'bg-[#ABD27A] border-[#ABD27A]' : 'bg-white border-black'
                            } transition-colors duration-200`}
                            style={{
                              color: isChecked ? '#ffffff' : undefined,
                            }}
                          />
                          <Label htmlFor={subId} className="text-sm font-normal">
                            {sub.label}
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

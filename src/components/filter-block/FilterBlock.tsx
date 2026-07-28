import { Label } from '@/shared/ui/label'
import { RadioGroup, RadioGroupItem } from '@/shared/ui/radio-group'
import { Checkbox } from '@/shared/ui/checkbox'
import { useState } from 'react'
import { categories, cities } from './filterData'

type CategoryItem = (typeof categories)[number]

const AllLinkIcon = (
  <svg width="16" height="8" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M8 7.93539C7.35391 7.93539 6.70782 7.68618 6.21863 7.197L0.20075 1.17912C-0.0669166 0.91145 -0.0669166 0.468416 0.20075 0.20075C0.468416 -0.0669166 0.911451 -0.0669166 1.17912 0.20075L7.197 6.21863C7.64003 6.66167 8.35997 6.66167 8.803 6.21863L14.8209 0.20075C15.0885 -0.0669166 15.5316 -0.0669166 15.7992 0.20075C16.0669 0.468416 16.0669 0.91145 15.7992 1.17912L9.78137 7.197C9.29218 7.68618 8.64609 7.93539 8 7.93539Z"
      fill="#253017"
    />
  </svg>
)

export function FilterBlock() {
  const [role, setRole] = useState<'all' | 'learn' | 'teach'>('all')
  const [gender, setGender] = useState<'any' | 'male' | 'female'>('any')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [openCategories, setOpenCategories] = useState<string[]>([])

  const toggleCategory = (id: string) => {
    const category = categories.find((c) => c.id === id)
    if (!category) return

    setOpenCategories((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]))
  }

  const handleSubcategoryChange = (subcategory: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories((prev) => [...prev, subcategory])
    } else {
      setSelectedCategories((prev) => prev.filter((c) => c !== subcategory))
    }
  }

  return (
    <div className="mb-16 p-6 bg-white shadow-sm w-81 ml-9">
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

          {categories.map((category: CategoryItem) => {
            const isOpen = openCategories.includes(category.id)
            const hasSelectedSub = category.subcategories.some((sub) =>
              selectedCategories.includes(sub),
            )

            return (
              <div key={category.id} className="mb-4 last:mb-0 text-sm">
                <div
                  onClick={() => toggleCategory(category.id)}
                  className="flex items-center justify-between w-full cursor-pointer group"
                >
                  <div className="flex items-center">
                    <div
                      className={`flex h-5 w-5 rounded-sm items-center justify-center mr-3 transition-all duration-200 ${
                        hasSelectedSub
                          ? 'bg-[#508826] text-white'
                          : 'bg-white border border-gray-200 text-gray-300 group-hover:border-gray-400'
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
                    <span>{category.name}</span>
                  </div>

                  <div
                    className={`flex items-center justify-center h-4 w-4 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    <svg
                      width="16"
                      height="8"
                      viewBox="0 0 16 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8 7.93539C7.35391 7.93539 6.70782 7.68618 6.21863 7.197L0.20075 1.17912C-0.0669166 0.91145 -0.0669166 0.468416 0.20075 0.20075C0.468416 -0.0669166 0.911451 -0.0669166 1.17912 0.20075L7.197 6.21863C7.64003 6.66167 8.35997 6.66167 8.803 6.21863L14.8209 0.20075C15.0885 -0.0669166 15.5316 -0.0669166 15.7992 0.20075C16.0669 0.468416 16.0669 0.91145 15.7992 1.17912L9.78137 7.197C9.29218 7.68618 8.64609 7.93539 8 7.93539Z"
                        fill="#253017"
                      />
                    </svg>
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-3 pl-6 space-y-2">
                    {category.subcategories.map((sub) => {
                      const subId = `sub-${sub.replace(/\s+/g, '-').toLowerCase()}`
                      const isChecked = selectedCategories.includes(sub)

                      return (
                        <div key={subId} className="flex items-center cursor-pointer">
                          <Checkbox
                            id={subId}
                            checked={isChecked}
                            onCheckedChange={(checked) => handleSubcategoryChange(sub, checked)}
                            className={`w- h-4 mr-2.5 ${
                              isChecked
                                ? 'bg-[#508826] border-[#508826]'
                                : 'bg-white border-gray-300'
                            } transition-colors duration-200`}
                            style={{
                              color: isChecked ? '#ffffff' : undefined,
                            }}
                          />
                          <Label htmlFor={subId} className="text-sm font-normal">
                            {sub}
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
            {AllLinkIcon}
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
          <div className="grid grid-cols-1 gap-3">
            {cities.map((name) => {
              const id = `city-${name.toLowerCase()}`
              const isChecked = selectedCities.includes(name)

              return (
                <div key={id} className="flex items-center cursor-pointer">
                  <Checkbox
                    id={id}
                    checked={isChecked}
                    onCheckedChange={(checked) => {
                      setSelectedCities((prev) =>
                        checked ? [...prev, name] : prev.filter((n) => n !== name),
                      )
                    }}
                    className="w-4 mr-2.5"
                  />
                  <Label htmlFor={id} className="text-sm font-normal">
                    {name}
                  </Label>
                </div>
              )
            })}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[#508826] text-sm cursor-pointer">
            <span>Все города</span>
            {AllLinkIcon}
          </div>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Plus, UserRound, X } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { DatePicker } from '@/shared/ui/date-picker'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'
import {
  Combobox,
  ComboboxActions,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from '@/shared/ui/combobox'
import { cn } from '@/shared/lib/utils'

import { GENDER_OPTIONS, type Gender } from '@/shared/lib/constants'
import { fetchCategories, fetchSubcategories } from '@/api/categories'
import { fetchCities } from '@/api/cities'
import type { Category, Subcategory } from '@/shared/types'
import type { IRegisterForm } from './types'
import ILLUSTRATION_SRC from '../.././../public/images/register-illustration.png'

const fieldClassName = 'h-10 w-full border-[#69735D]'

export interface IRegisterStep2 {
  avatar: File | null
  name: string
  birthDate: Date | null
  gender: Gender | null
  city: string | null
  categoryId: string | null
  subcategoryId: string | null
}

interface IRegisterStep2Errors {
  name: string
  birthDate: string
  gender: string
  city: string
  categoryId: string
  subcategoryId: string
}

interface RegistrationStep2Props {
  form: IRegisterForm
  onChangeForm: <K extends keyof IRegisterForm>(field: K, value: IRegisterForm[K]) => void
  onBack: () => void
  onSubmitForm: () => void
}

export function RegistrationStep2({
  form,
  onChangeForm,
  onBack,
  onSubmitForm,
}: RegistrationStep2Props): React.JSX.Element {
  const [errors, setErrors] = useState<IRegisterStep2Errors>({
    name: '',
    birthDate: '',
    gender: '',
    city: '',
    categoryId: '',
    subcategoryId: '',
  })

  const [categories, setCategories] = useState<Category[]>([])
  const [subcategories, setSubcategories] = useState<Subcategory[]>([])
  const [cities, setCities] = useState<string[]>([])

  const avatarInputRef = useRef<HTMLInputElement>(null)

  const avatarPreviewUrl = useMemo(
    () => (form.avatar ? URL.createObjectURL(form.avatar) : null),
    [form.avatar],
  )

  useEffect(() => {
    return () => {
      if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl)
    }
  }, [avatarPreviewUrl])

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
    fetchSubcategories()
      .then(setSubcategories)
      .catch(() => setSubcategories([]))
    fetchCities()
      .then(setCities)
      .catch(() => setCities([]))
  }, [])

  const updateFormField = <K extends keyof IRegisterStep2>(field: K, value: IRegisterForm[K]) => {
    onChangeForm(field, value)
    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: '',
    }))
  }

  const validateForm = () => {
    const nextErrors: IRegisterStep2Errors = {
      name: '',
      birthDate: '',
      gender: '',
      city: '',
      categoryId: '',
      subcategoryId: '',
    }

    if (form.name.trim().length === 0) {
      nextErrors.name = 'Введите имя'
    } else if (form.name.trim().length < 2) {
      nextErrors.name = 'Имя должно содержать минимум 2 символа'
    }

    if (!form.birthDate) {
      nextErrors.birthDate = 'Выберите дату рождения'
    }

    if (!form.gender) {
      nextErrors.gender = 'Выберите пол'
    }

    if (!form.city) {
      nextErrors.city = 'Выберите город'
    }

    if (!form.categoryId) {
      nextErrors.categoryId = 'Выберите категорию'
    }

    if (!form.subcategoryId) {
      nextErrors.subcategoryId = 'Выберите подкатегорию'
    }

    setErrors(nextErrors)

    return Object.values(nextErrors).every((error) => error.length === 0)
  }

  const visibleSubcategories = useMemo(() => {
    if (!form.categoryId) return subcategories
    return subcategories.filter((subcategory) => subcategory.categoryId === form.categoryId)
  }, [subcategories, form.categoryId])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validateForm()) return

    onSubmitForm()
  }

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-space-lg md:grid-cols-2">
      {/* Левая колонка — форма */}
      <div className="rounded-3xl bg-card px-[60px] py-space-2xl shadow-shadow-sm">
        <form
          className="mx-auto flex w-full max-w-md flex-col gap-space-md"
          onSubmit={handleSubmit}
          noValidate
        >
          <input
            ref={avatarInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null
              updateFormField('avatar', file)
              event.target.value = ''
            }}
          />
          <div className="relative mx-auto mb-space-sm size-16">
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              aria-label={form.avatar ? 'Изменить фото профиля' : 'Добавить фото профиля'}
              className="flex size-16 items-center justify-center overflow-hidden rounded-full border border-border bg-muted"
            >
              {avatarPreviewUrl ? (
                <img src={avatarPreviewUrl} alt="" className="size-full object-cover" />
              ) : (
                <UserRound className="size-7 text-muted-foreground" strokeWidth={1.5} />
              )}
            </button>
            <span className="pointer-events-none absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-card">
              <Plus className="size-3" />
            </span>
            {form.avatar && (
              <button
                type="button"
                onClick={() => updateFormField('avatar', null)}
                aria-label="Удалить фото профиля"
                className="absolute -left-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-foreground/70 text-background ring-2 ring-card"
              >
                <X className="size-3" />
              </button>
            )}
          </div>

          <div className="flex flex-col gap-space-xs">
            <Label htmlFor="name">Имя</Label>
            <Input
              id="name"
              placeholder="Введите ваше имя"
              value={form.name}
              onChange={(event) => updateFormField('name', event.target.value)}
              aria-invalid={!!errors.name}
              className={cn(fieldClassName, errors.name && 'border-destructive')}
            />
            {errors.name && <span className="text-caption text-destructive">{errors.name}</span>}
          </div>

          <div className="grid grid-cols-2 gap-space-sm">
            <div className="flex flex-col gap-space-xs">
              <Label htmlFor="birthDate">Дата рождения</Label>
              <DatePicker
                id="birthDate"
                value={form.birthDate}
                onChange={(value) => updateFormField('birthDate', value)}
                aria-invalid={!!errors.birthDate}
                className={cn(errors.birthDate && 'border-destructive')}
              />
              {errors.birthDate && (
                <span className="text-caption text-destructive">{errors.birthDate}</span>
              )}
            </div>

            <div className="flex flex-col gap-space-xs">
              <Label htmlFor="gender">Пол</Label>
              <Select
                value={form.gender}
                onValueChange={(value) => updateFormField('gender', value as Gender)}
              >
                <SelectTrigger
                  id="gender"
                  aria-invalid={!!errors.gender}
                  className={cn(
                    fieldClassName,
                    'justify-between',
                    errors.gender && 'border-destructive',
                  )}
                >
                  <SelectValue>
                    {(value: Gender | null) =>
                      GENDER_OPTIONS.find((option) => option.value === value)?.label ?? 'Не указан'
                    }
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {GENDER_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.gender && (
                <span className="text-caption text-destructive">{errors.gender}</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-space-xs">
            <Label htmlFor="city">Город</Label>
            <Combobox
              items={cities}
              value={form.city}
              onValueChange={(value) => updateFormField('city', value)}
            >
              <ComboboxInputGroup>
                <ComboboxInput
                  id="city"
                  placeholder="Не указан"
                  aria-invalid={!!errors.city}
                  className={cn(fieldClassName, errors.city && 'border-destructive')}
                />
                <ComboboxActions>
                  <ComboboxClear />
                  <ComboboxTrigger />
                </ComboboxActions>
              </ComboboxInputGroup>
              <ComboboxContent>
                <ComboboxEmpty>Город не найден</ComboboxEmpty>
                <ComboboxList>
                  {(city: string) => (
                    <ComboboxItem key={city} value={city}>
                      {city}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
            {errors.city && <span className="text-caption text-destructive">{errors.city}</span>}
          </div>

          <div className="flex flex-col gap-space-xs">
            <Label htmlFor="category">Категория навыка, которому хотите научиться</Label>
            <Select
              value={form.categoryId}
              onValueChange={(value) => {
                updateFormField('categoryId', value)
                updateFormField('subcategoryId', null)
              }}
            >
              <SelectTrigger
                id="category"
                aria-invalid={!!errors.categoryId}
                className={cn(
                  fieldClassName,
                  'justify-between',
                  errors.categoryId && 'border-destructive',
                )}
              >
                <SelectValue>
                  {(value: string | null) =>
                    categories.find((category) => category.id === value)?.name ??
                    'Выберите категорию'
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.categoryId && (
              <span className="text-caption text-destructive">{errors.categoryId}</span>
            )}
          </div>

          <div className="flex flex-col gap-space-xs">
            <Label htmlFor="subcategory">Подкатегория навыка, которому хотите научиться</Label>
            <Select
              value={form.subcategoryId}
              onValueChange={(value) => {
                const subcategory = subcategories.find((item) => item.id === value)
                updateFormField('subcategoryId', value)
                if (subcategory) {
                  updateFormField('categoryId', subcategory.categoryId)
                }
              }}
            >
              <SelectTrigger
                id="subcategory"
                aria-invalid={!!errors.subcategoryId}
                className={cn(
                  fieldClassName,
                  'justify-between',
                  errors.subcategoryId && 'border-destructive',
                )}
              >
                <SelectValue>
                  {(value: string | null) =>
                    subcategories.find((subcategory) => subcategory.id === value)?.name ??
                    'Выберите подкатегорию'
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {visibleSubcategories.map((subcategory) => (
                  <SelectItem key={subcategory.id} value={subcategory.id}>
                    {subcategory.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.subcategoryId && (
              <span className="text-caption text-destructive">{errors.subcategoryId}</span>
            )}
          </div>

          <div className="mt-space-sm grid grid-cols-2 gap-space-sm">
            <Button
              type="button"
              variant="outline"
              className="h-10 border-[#69735D] bg-white"
              onClick={onBack}
            >
              Назад
            </Button>
            <Button type="submit" className="h-10">
              Продолжить
            </Button>
          </div>
        </form>
      </div>

      {/* Правая колонка — приветствие/иллюстрация */}
      <div className="hidden flex-col items-center justify-center gap-space-md rounded-3xl bg-white p-space-xl text-center md:flex">
        <img src={ILLUSTRATION_SRC} alt="" className="max-h-56 w-auto" />
        <h2>Расскажите немного о себе</h2>
        <p className="max-w-xs text-muted-foreground">
          Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена
        </p>
      </div>
    </div>
  )
}

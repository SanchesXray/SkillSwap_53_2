import { useEffect, useRef, useState, useMemo, type DragEvent, type FormEvent } from 'react'
import { ImagePlus, Presentation, X } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Textarea } from '@/shared/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'
import { cn } from '@/shared/lib/utils'

import { fetchCategories, fetchSubcategories } from '@/api/categories'
import type { Category, Subcategory } from '@/shared/types'
import type { IRegisterForm } from './types'

const fieldClassName = 'h-10 w-full border-[#69735D]'

interface IRegisterStep3Errors {
  skillName: string
  description: string
  categoryId: string
  subcategoryId: string
}

interface RegistrationStep3Props {
  form: IRegisterForm
  onChangeForm: <K extends keyof IRegisterForm>(field: K, value: IRegisterForm[K]) => void
  onBack: () => void
  onSubmitForm: () => void
}

export function RegistrationStep3({
  form,
  onChangeForm,
  onBack,
  onSubmitForm,
}: RegistrationStep3Props): React.JSX.Element {
  const [errors, setErrors] = useState<IRegisterStep3Errors>({
    skillName: '',
    description: '',
    categoryId: '',
    subcategoryId: '',
  })

  const [categories, setCategories] = useState<Category[]>([])
  const [subcategories, setSubcategories] = useState<Subcategory[]>([])
  const [isDraggingOver, setIsDraggingOver] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
    fetchSubcategories()
      .then(setSubcategories)
      .catch(() => setSubcategories([]))
  }, [])

  const updateFormField = <K extends keyof IRegisterForm>(field: K, value: IRegisterForm[K]) => {
    onChangeForm(field, value)
    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: '',
    }))
  }

  const addImages = (files: FileList | null) => {
    if (!files || files.length === 0) return
    onChangeForm('images', [...form.images, ...Array.from(files)])
  }

  const removeImage = (index: number) => {
    onChangeForm(
      'images',
      form.images.filter((_, currentIndex) => currentIndex !== index),
    )
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDraggingOver(false)
    addImages(event.dataTransfer.files)
  }

  const validateForm = () => {
    const nextErrors: IRegisterStep3Errors = {
      skillName: '',
      description: '',
      categoryId: '',
      subcategoryId: '',
    }

    if (form.skillName.trim().length === 0) {
      nextErrors.skillName = 'Введите название навыка'
    }

    if (form.description.trim().length === 0) {
      nextErrors.description = 'Добавьте описание навыка'
    }

    if (!form.skillCategoryId) {
      nextErrors.categoryId = 'Выберите категорию'
    }

    if (!form.skillSubcategoryId) {
      nextErrors.subcategoryId = 'Выберите подкатегорию'
    }

    setErrors(nextErrors)

    return Object.values(nextErrors).every((error) => error.length === 0)
  }

  const visibleSubcategories = useMemo(() => {
    if (!form.skillCategoryId) return subcategories
    return subcategories.filter(
      (subcategory) => subcategory.categoryId === form.skillCategoryId,
    )
  }, [subcategories, form.skillCategoryId])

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
          <div className="flex flex-col gap-space-xs">
            <Label htmlFor="skillName">Название навыка</Label>
            <Input
              id="skillName"
              placeholder="Введите название вашего навыка"
              value={form.skillName}
              onChange={(event) => updateFormField('skillName', event.target.value)}
              aria-invalid={!!errors.skillName}
              className={cn(fieldClassName, errors.skillName && 'border-destructive')}
            />
            {errors.skillName && (
              <span className="text-caption text-destructive">{errors.skillName}</span>
            )}
          </div>

          <div className="flex flex-col gap-space-xs">
            <Label htmlFor="category">Категория навыка</Label>
            <Select
              value={form.skillCategoryId}
              onValueChange={(value) => {
                updateFormField('skillCategoryId', value)
                updateFormField('skillSubcategoryId', null)
                setErrors((currentErrors) => ({
                  ...currentErrors,
                  categoryId: '',
                  subcategoryId: '',
                }))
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
                    'Выберите категорию навыка'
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
            <Label htmlFor="subcategory">Подкатегория навыка</Label>
            <Select
              value={form.skillSubcategoryId}
              onValueChange={(value) => {
                const subcategory = subcategories.find((item) => item.id === value)

                updateFormField('skillSubcategoryId', value)
                setErrors((currentErrors) => ({
                  ...currentErrors,
                  subcategoryId: '',
                }))

                if (subcategory) {
                  updateFormField('skillCategoryId', subcategory.categoryId)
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
                    'Выберите подкатегорию навыка'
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

          <div className="flex flex-col gap-space-xs">
            <Label htmlFor="description">Описание</Label>
            <Textarea
              id="description"
              placeholder="Коротко опишите, чему можете научить"
              value={form.description}
              onChange={(event) => updateFormField('description', event.target.value)}
              aria-invalid={!!errors.description}
              className={errors.description ? 'border-destructive' : undefined}
            />
            {errors.description && (
              <span className="text-caption text-destructive">{errors.description}</span>
            )}
          </div>

          <div className="flex flex-col gap-space-xs">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(event) => {
                addImages(event.target.files)
                event.target.value = ''
              }}
            />
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  fileInputRef.current?.click()
                }
              }}
              onDragOver={(event) => {
                event.preventDefault()
                setIsDraggingOver(true)
              }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={handleDrop}
              className={cn(
                'flex cursor-pointer flex-col items-center justify-center gap-space-xs rounded-lg border border-dashed border-[#69735D] px-space-md py-space-md text-center transition-colors',
                isDraggingOver && 'bg-muted',
              )}
            >
              <span className="text-caption text-muted-foreground">
                Перетащите или выберите изображения навыка
              </span>
              <span className="flex items-center gap-1.5 text-caption text-primary">
                <ImagePlus className="size-4" />
                Выбрать изображения
              </span>
            </div>

            {form.images.length > 0 && (
              <div className="flex flex-wrap gap-space-xs">
                {form.images.map((image, index) => (
                  <div
                    key={`${image.name}-${index}`}
                    className="relative size-16 overflow-hidden rounded-lg border border-border"
                  >
                    <img
                      src={URL.createObjectURL(image)}
                      alt={image.name}
                      className="size-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      aria-label="Удалить изображение"
                      className="absolute top-0.5 right-0.5 flex size-4 items-center justify-center rounded-full bg-foreground/70 text-background"
                    >
                      <X className="size-2.5" />
                    </button>
                  </div>
                ))}
              </div>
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
        <Presentation className="size-24 text-primary" strokeWidth={1} />
        <h2>Укажите, чем вы готовы поделиться</h2>
        <p className="max-w-xs text-muted-foreground">
          Так другие люди смогут увидеть ваши предложения и предложить вам обмен!
        </p>
      </div>
    </div>
  )
}

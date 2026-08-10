import React, { useEffect, useState } from 'react'
import { ProfilePageUI } from './ProfilePageUI'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  getCurrentUserById,
  getCurrentUserSelector,
  updateCurrentUser,
} from '@/entities/user/model/profileSlice'
import { AppDispatch } from '@/store'
import { getAllCities, getCitiesSelectors } from '@/entities/cities/model/citiesSlice'
import { EMAIL_REGEX, GENDER_OPTIONS } from '@/shared/lib/constants'
import { User } from '@/shared/types'
import { birthDateLimits } from '@/utils/dateUtils'
import { getAuthUser } from '@/features/auth/model/authUtils'
import { fileToCompressedDataUrl } from '@/shared/lib/imageUtils'

export type TErrorsProfileForm = {
  name?: string
  email?: string
  birthDate?: string
  gender?: string
  location?: string
  aboutMe?: string
  password?: string
  avatarUrl?: string
}

export default function ProfilePage() {
  const currentUser = useAppSelector(getCurrentUserSelector)
  const cities = useAppSelector(getCitiesSelectors)
  const dispatch: AppDispatch = useAppDispatch()
  useEffect(() => {
    const user = getAuthUser()
    if (user) {
      dispatch(getCurrentUserById())
    }
  }, [dispatch])

  useEffect(() => {
    dispatch(getAllCities())
  }, [dispatch])

  const [formData, setFormData] = useState({
    name: currentUser?.name ?? '',
    email: currentUser?.email ?? '',
    birthDate: currentUser?.age ?? '',
    gender: currentUser?.gender ?? '',
    location: currentUser?.location ?? '',
    aboutMe: currentUser?.aboutMe ?? '',
    password: '',
    avatarUrl: currentUser?.avatarUrl ?? '',
  })

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser?.name ?? '',
        email: currentUser?.email ?? '',
        birthDate: currentUser.birthDate ?? '',
        gender: currentUser?.gender ?? '',
        location: currentUser?.location ?? '',
        aboutMe: currentUser?.aboutMe ?? '',
        password: '',
        avatarUrl: currentUser?.avatarUrl ?? '',
      })
    }
  }, [currentUser])

  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false)
  const [errors, setErrors] = useState<TErrorsProfileForm>({})

  const fieldValidate = (name: string, value: string): string | undefined => {
    //покажет ошибку при исчезновении фокуса с поля (дату валидируем отдельно, пол валидировать не надо)
    if (name === 'name' && value.length < 2) {
      return 'Имя должно содержать минимум 2 символа'
    }
    if (name === 'email' && (!EMAIL_REGEX.test(value) || value.length === 0)) {
      return 'Некорректный email'
    }
    if (name === 'password' && value.length < 8 && value.length > 0) {
      return 'Пароль должен содержать минимум 8 символов'
    }
    return undefined
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    const fieldError = fieldValidate(name, value)
    setErrors((prev) => ({ ...prev, [name]: fieldError }))
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    const error = fieldValidate(name, value)
    setErrors((prev) => ({ ...prev, [name]: error }))
  }

  const handleAvatarChange = async (file: File) => {
    try {
      //мок-сервер не принимает файлы, поэтому храним аватар строкой (сжатый data URL), как и при регистрации
      const avatarUrl = await fileToCompressedDataUrl(file)
      setFormData((prev) => ({ ...prev, avatarUrl }))
      setErrors((prev) => ({ ...prev, avatarUrl: undefined }))
    } catch {
      setErrors((prev) => ({ ...prev, avatarUrl: 'Не удалось обработать изображение' }))
    }
  }

  const handleAvatarError = (message: string) => {
    setErrors((prev) => ({ ...prev, avatarUrl: message }))
  }

  const hasError = Object.values(errors).some((err) => err !== undefined) //оставляем в errors только реальные ошибки (из-за подхода с onBlur, т.к. ошибки появляются и попадают в errors при потере фокуса)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!hasError) {
      const payload = { ...formData } as Partial<User>

      if (!payload.password) {
        delete payload.password //если пароль пуст, удаляем это поле из формы и отправляем без него (иначе пароль перезапишется на пустой)
      }

      if (!payload.avatarUrl) {
        delete payload.avatarUrl //аватар не выбран и его не было — не затираем поле пустой строкой
      }
      dispatch(updateCurrentUser(payload))
        .unwrap()
        .then(() => {
          closePassword() //при успешном сохранении пароль очистился и закрылся
        })
    }
  }

  const handleDateChange = (date: Date | undefined | null) => {
    if (!date) {
      setFormData((prev) => ({ ...prev, birthDate: '' }))
      setErrors((prev) => ({ ...prev, birthDate: undefined }))
      return
    }
    const dateString = date ? date.toLocaleDateString('en-CA') : ''
    setFormData((prev) => ({ ...prev, birthDate: dateString }))

    const { minDate, maxDate } = birthDateLimits()
    if (date < minDate || date > maxDate) {
      //если установленная дата выходит за установленные границы - позволяем выбрать, но ставим ошибку => кнопка заблокирована, пока не введут корректную дату
      setErrors((prev) => ({
        ...prev,
        birthDate: 'Некорректная дата рождения. Допустимый возраст от 18 лет.',
      }))
    } else {
      setErrors((prev) => ({ ...prev, birthDate: undefined }))
    }
  }

  const enableButton =
    (formData.name !== (currentUser?.name ?? '') ||
      formData.email !== (currentUser?.email ?? '') ||
      formData.location !== (currentUser?.location ?? '') ||
      formData.aboutMe !== (currentUser?.aboutMe ?? '') ||
      formData.password !== '' ||
      formData.birthDate !== (currentUser?.birthDate ?? '') ||
      formData.gender !== (currentUser?.gender ?? '') ||
      formData.avatarUrl !== (currentUser?.avatarUrl ?? '')) &&
    !hasError

  const openPassword = () => setIsNewPasswordVisible(true)
  const closePassword = () => {
    setIsNewPasswordVisible(false)
    setFormData((prev) => ({ ...prev, password: '' }))
    setErrors((prev) => {
      const newError = { ...prev }
      delete newError.password //при закрытии поля удаляем ошибку пароля, если она была (т.к. несохраненный пароль при закрытии поля становится "")
      return newError
    })
  }

  const genderOptions = GENDER_OPTIONS.filter((option) => option.value !== 'unspecified') //в верстку лучше не зашивать, должен быть единый источник данных

  return (
    <ProfilePageUI
      name={formData.name}
      email={formData.email}
      birthDate={formData.birthDate}
      gender={formData.gender}
      genders={genderOptions}
      location={formData.location} //в текущем пользователе в location находится "город, старна", а с сервера приходит только список городов, без стран.
      cities={cities}
      aboutMe={formData.aboutMe}
      password={formData.password}
      avatarUrl={formData.avatarUrl}
      onAvatarChange={handleAvatarChange}
      onAvatarError={handleAvatarError}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      handleBLur={handleBlur}
      errors={errors}
      isButtonEnabled={enableButton}
      isNewPasswordVisible={isNewPasswordVisible}
      openPassword={openPassword}
      closePassword={closePassword}
      onDateChange={handleDateChange}
    />
  )
}

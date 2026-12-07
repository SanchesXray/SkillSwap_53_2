import { City } from '@/shared/types'
import { TErrorsProfileForm } from '.'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'
import { DatePicker } from '@/shared/ui/date-picker'
import { GENDER_OPTIONS } from '@/shared/lib/constants'
import { AvatarUpload } from '@/shared/ui/AvatarUpload'

type TProfilePageUIProps = {
  name: string
  email: string
  birthDate: string
  gender: string
  genders: (typeof GENDER_OPTIONS)[number][] //массив, каждый элемент которого содержит такую же структуру, как любой элемент GENDER_OPTIONS. необязательно строго 3 элемента, главное - совпадение структуры внутренних элементов
  location: string
  cities: City[]
  aboutMe: string
  password: string
  avatarUrl: string
  onAvatarChange: (file: File) => void
  onAvatarError: (message: string) => void
  errors: TErrorsProfileForm
  handleSubmit: (e: React.FormEvent) => void
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void
  handleBLur: (e: React.FocusEvent<HTMLInputElement>) => void
  isButtonEnabled: boolean
  isNewPasswordVisible: boolean
  openPassword: () => void
  closePassword: () => void
  onDateChange: (date: Date | undefined | null) => void
}

export function ProfilePageUI({
  name,
  email,
  birthDate,
  gender,
  genders,
  location,
  cities,
  aboutMe,
  password,
  avatarUrl,
  onAvatarChange,
  onAvatarError,
  errors,
  handleChange,
  handleSubmit,
  handleBLur,
  isButtonEnabled,
  openPassword,
  isNewPasswordVisible,
  closePassword,
  onDateChange,
}: TProfilePageUIProps) {
  return (
    <main className="flex-1 bg-gray-50">
      <section className=" bg-white p-15 rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <form onSubmit={handleSubmit} className="w-full">
            <div className="mb-6">
              <label className="block text-m mb-1">Почта</label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={email}
                  placeholder="Введите адрес электронной почты..."
                  onChange={handleChange}
                  className="w-full px-3 py-3 pr-10 border border-[#69735D] rounded-md"
                  onBlur={handleBLur}
                />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                <img
                  src={`${import.meta.env.BASE_URL}assets/profile/edit.svg`}
                  alt="Редактировать"
                  className="absolute inset-y-3 right-4 w-6 h-6 flex items-center justify-center"
                />
              </div>
              {!isNewPasswordVisible && (
                <p
                  onClick={openPassword}
                  className="mt-3 text-m text-[#508826] cursor-pointer hover:underline"
                >
                  Изменить пароль
                </p>
              )}
              {isNewPasswordVisible && (
                <Button
                  type="button"
                  onClick={closePassword}
                  variant={'outline'}
                  className="font-normal mt-3 p-5 text-base"
                >
                  Отмена
                </Button>
              )}
            </div>

            <div
              className={cn(
                'mb-6 animate-in fade-in slide-in-form-top-4 duration-300',
                isNewPasswordVisible ? 'block' : 'hidden',
              )}
            >
              <label className="block text-m mb-1">Новый пароль</label>
              <div className="relative">
                <input
                  type="password"
                  name="password"
                  value={password}
                  placeholder="Введите новый пароль..."
                  onChange={handleChange}
                  className="w-full px-3 py-3 pr-10 border border-[#69735D] rounded-md"
                />
                {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
                <img
                  src={`${import.meta.env.BASE_URL}assets/profile/edit.svg`}
                  alt="Редактировать"
                  className="absolute inset-y-3 right-4 w-6 h-6 flex items-center justify-center"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-m mb-1">Имя</label>
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={name}
                  placeholder="Введите имя..."
                  onChange={handleChange}
                  className="w-full px-3 py-3 pr-10 border border-[#69735D] rounded-md"
                  onBlur={handleBLur}
                />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                <img
                  src={`${import.meta.env.BASE_URL}assets/profile/edit.svg`}
                  alt="Редактировать"
                  className="absolute inset-y-3 right-4 w-6 h-6 flex items-center justify-center"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-m mb-1">Дата рождения</label>
                <div className="relative">
                  <DatePicker
                    value={birthDate ? new Date(birthDate) : null}
                    onChange={onDateChange}
                    className="w-full px-3 py-3 border border-[#69735D] rounded-md"
                  />
                  {errors.birthDate && (
                    <p className="text-red-600 text-sm mt-1">{errors.birthDate}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-m mb-1">Пол</label>
                <div className="relative">
                  <Select
                    value={gender}
                    onValueChange={(value) => {
                      const syntheticEvent = {
                        target: { name: 'gender', value },
                      } as React.ChangeEvent<HTMLSelectElement>
                      handleChange(syntheticEvent)
                    }}
                  >
                    <SelectTrigger className="w-full pl-3 py-3 border border-[#69735D] rounded-md text-base [&>svg]:hidden">
                      <SelectValue placeholder="Выберите пол" />
                    </SelectTrigger>
                    <SelectContent className="text-base">
                      {genders.map((genderItem) => (
                        <SelectItem
                          className="text-base"
                          key={genderItem.value}
                          value={genderItem.label /*ориентируюсь на то, что приходит с сервера */}
                        >
                          {genderItem.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                    <img src={`${import.meta.env.BASE_URL}assets/Vector.svg`}className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-m mb-1">Город</label>
              <div className="relative">
                <Select
                  value={location}
                  onValueChange={(value) => {
                    const syntheticEvent = {
                      target: { name: 'location', value },
                    } as React.ChangeEvent<HTMLSelectElement>
                    handleChange(
                      syntheticEvent,
                    ) /* т.к. работаем с shadcn, и у Selecta нет пропа name */
                  }}
                >
                  <SelectTrigger className="w-full pl-3 py-3 border border-[#69735D] rounded-md text-base [&>svg]:hidden">
                    <SelectValue placeholder="Выберите город" />
                  </SelectTrigger>
                  <SelectContent className="text-base">
                    {cities.map((cityItem) => (
                      <SelectItem className="text-base" key={cityItem.id} value={cityItem.name}>
                        {cityItem.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                  <img src={`${import.meta.env.BASE_URL}assets/Vector.svg`}className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-m mb-1">О себе</label>
              <div className="relative">
                <textarea
                  name="aboutMe"
                  rows={4}
                  placeholder="Расскажите о себе..."
                  value={aboutMe}
                  onChange={handleChange}
                  className="w-full px-3 py-3 pr-12 border border-[#69735D] rounded-md resize-none"
                />
                <img
                  src={`${import.meta.env.BASE_URL}assets/profile/edit.svg`}
                  alt="Редактировать"
                  className="absolute inset-y-3 right-4 w-6 h-6 flex items-center justify-center"
                />
              </div>
            </div>

            <div className="mt-8">
              <button
                disabled={!isButtonEnabled}
                type="submit"
                className={cn(
                  'w-full px-6 py-2.5 rounded-md transition-colors duration-200',
                  !isButtonEnabled ? 'bg-[var(--input)]' : 'bg-[var(--accent)] hover:bg-[#DEEBC5]',
                )}
              >
                Сохранить
              </button>
            </div>
          </form>

          <div className="flex justify-center">
            <AvatarUpload
              size="lg"
              avatarUrl={avatarUrl || null}
              onChange={onAvatarChange}
              onError={onAvatarError}
              error={errors.avatarUrl}
            />
          </div>
        </div>
      </section>
    </main>
  )
}

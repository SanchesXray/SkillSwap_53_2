import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    birthDate: '',
    gender: '',
    city: '',
    about: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Отправляем данные:', formData)
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="px-6 py-8 md:px-10 lg:px-12">
        <div className="flex gap-8">
          <aside className="w-70 bg-white p-6 rounded-xl sticky top-8 h-[calc(100vh-3rem)]">
            <nav className="space-y-2">
              <Link
                to="/"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <img src="/assets/profile/request.svg" className="h-6 w-6" alt="Заявки" />
                <span>Заявки</span>
              </Link>

              <Link
                to="/"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <img src="/assets/profile/message-text.svg" className="h-6 w-6" alt="Мои обмены" />
                <span>Мои обмены</span>
              </Link>

              <Link
                to="/"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <img src="/assets/profile/like.svg" className="h-6 w-6" alt="Избранное" />
                <span>Избранное</span>
              </Link>

              <Link
                to="/"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <img src="/assets/profile/idea.svg" className="h-6 w-6" alt="Мои навыки" />
                <span>Мои навыки</span>
              </Link>

              <span className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#DEEBC5]">
                <img src="/assets/profile/user.svg" className="h-6 w-6" alt="Личные данные" />
                <span>Личные данные</span>
              </span>
            </nav>
          </aside>

          <section className="flex-1 bg-white p-8 rounded-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <form onSubmit={handleSubmit} className="w-full">
                <div className="mb-6">
                  <label className="block text-m mb-1">Почта</label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      placeholder="Введите адрес электронной почты..."
                      onChange={handleChange}
                      className="w-full px-3 py-3 pr-10 border border-[#69735D] rounded-md"
                    />
                    <img
                      src="/assets/profile/edit.svg"
                      alt="Редактировать"
                      className="absolute inset-y-3 right-4 w-6 h-6 flex items-center justify-center"
                    />
                  </div>

                  <p className="mt-3 text-m text-[#508826] cursor-pointer hover:underline">
                    Изменить пароль
                  </p>
                </div>

                <div className="mb-6">
                  <label className="block text-m mb-1">Имя</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      placeholder="Введите имя..."
                      onChange={handleChange}
                      className="w-full px-3 py-3 pr-10 border border-[#69735D] rounded-md"
                    />
                    <img
                      src="/assets/profile/edit.svg"
                      alt="Редактировать"
                      className="absolute inset-y-3 right-4 w-6 h-6 flex items-center justify-center"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-m mb-1">Дата рождения</label>
                    <div className="relative">
                      <input
                        type="date"
                        name="birthDate"
                        value={formData.birthDate}
                        onChange={handleChange}
                        className="w-full px-3 py-3 border border-[#69735D] rounded-md"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-m mb-1">Пол</label>
                    <div className="relative">
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full pl-3 py-3 border border-[#69735D] rounded-md appearance-none"
                      >
                        <option value="">Выберите пол</option>
                        <option value="Мужской">Мужской</option>
                        <option value="Женский">Женский</option>
                      </select>

                      <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                        <img src="/assets/Vector.svg" className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-m mb-1">Город</label>
                  <div className="relative">
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full pl-3 py-3 border border-[#69735D] rounded-md appearance-none"
                    >
                      <option value="">Выберите город</option>
                      <option value="Москва">Москва</option>
                    </select>

                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                      <img src="/assets/Vector.svg" className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-m mb-1">О себе</label>
                  <div className="relative">
                    <textarea
                      name="about"
                      rows={4}
                      placeholder="Расскажите о себе..."
                      value={formData.about}
                      onChange={handleChange}
                      className="w-full px-3 py-3 pr-12 border border-[#69735D] rounded-md resize-none"
                    />
                    <img
                      src="/assets/profile/edit.svg"
                      alt="Редактировать"
                      className="absolute inset-y-3 right-4 w-6 h-6 flex items-center justify-center"
                    />
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    className="w-full px-6 py-2.5 rounded-md text-[#69735D] bg-[#E4E8DF]"
                  >
                    Сохранить
                  </button>
                </div>
              </form>

              <div className="w-[320px] shrink-0 ml-30">
                <div className="relative">
                  <img src="" className="w-60 h-60 rounded-full border border-gray-300" />

                  <button
                    type="button"
                    className="absolute bottom-2 right-18 w-15 h-15 rounded-full shadow-md bg-[#DEEBC5] flex items-center justify-center"
                  >
                    <img
                      src="/assets/profile/gallery-edit.svg"
                      alt="Редактировать фото"
                      className="w-6 h-6"
                    />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

import { useState } from 'react'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { cn } from '@/shared/lib/utils'
import { Eye, EyeOff } from 'lucide-react'
import RegistrationImage from '../../../public/images/register-illustration.png'
import { Button } from '@/shared/ui/button'
import { EMAIL_REGEX } from '@/shared/lib/constants'

interface IRegistrationStep1 {
  email: string
  password: string
  errorForm: string
  isSumbitForm: boolean

  onSetEmail: (email: string) => void
  onSetPassword: (password: string) => void
  onSubmitForm: () => Promise<void> | void
}

export function RegistrationStep1({
  email,
  password,
  errorForm,
  onSetEmail,
  onSetPassword,
  onSubmitForm,
  isSumbitForm,
}: IRegistrationStep1): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const validateForm = () => {
    let isValid = true

    if (email.trim().length === 0) {
      setEmailError('Поле email не может быть пустым')
      isValid = false
    } else if (!EMAIL_REGEX.test(email)) {
      setEmailError('Введите корректный email')
      isValid = false
    } else {
      setEmailError('')
    }

    if (password.trim().length === 0) {
      setPasswordError('Пароль не может быть пустым')
      isValid = false
    } else if (password.trim().length < 8) {
      setPasswordError('Пароль меньше 8 символов')
      isValid = false
    } else {
      setPasswordError('')
    }

    return isValid
  }

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault()

    if (!validateForm()) return

    void onSubmitForm()
  }

  const handleEmailChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    onSetEmail(event.target.value)
    setEmailError('')
    setPasswordError('')
  }

  const handlePasswordChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    onSetPassword(event.target.value)
    setEmailError('')
    setPasswordError('')
  }

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-space-lg md:grid-cols-2">
        <div className="rounded-3xl bg-card px-[60px] py-[120px] shadow-shadow-sm">
          <form
            className="mx-auto flex w-full max-w-md flex-col gap-space-md"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-space-xs">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="text"
                autoComplete="email"
                placeholder="Введите email"
                className={cn('h-10 border-[#69735D]', emailError && 'border-destructive')}
                value={email}
                onChange={handleEmailChange}
              />
              {emailError && (
                <span className="text-caption text-destructive">{emailError}</span>
              )}
            </div>

            <div className="flex flex-col gap-space-xs">
              <Label htmlFor="password">Пароль</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Придумайте надёжный пароль"
                  value={password}
                  onChange={handlePasswordChange}
                  className={cn('h-10 border-[#69735D]', passwordError && 'border-destructive')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {passwordError ? (
                <span className="text-caption text-destructive">{passwordError}</span>
              ) : (
                <span className="caption">Пароль должен содержать не менее 8 знаков</span>
              )}
            </div>

            {errorForm && <p className="text-caption text-destructive">{errorForm}</p>}

            <Button
              type="submit"
              disabled={isSumbitForm}
              className="mt-auto h-10 w-full justify-center"
            >
              {isSumbitForm ? 'Проверяем...' : 'Далее'}
            </Button>
          </form>
        </div>

        <div className="hidden flex-col items-center justify-center gap-space-md rounded-3xl bg-white p-space-xl text-center md:flex">
          <img
            src={RegistrationImage}
            alt=""
            className="max-h-56 w-auto"
          />
          <h2>Добро пожаловать в SkillSwap!</h2>
          <p className="max-w-xs">
            Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми
          </p>
        </div>
      </div>
  )
}

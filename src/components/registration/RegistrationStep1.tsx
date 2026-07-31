import { useState } from 'react'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { cn } from '@/shared/lib/utils'
import { Eye, EyeOff } from 'lucide-react'
import RegistrationImage from '../../../public/images/register-illustration.png'
import { Button } from '@/shared/ui/button'
import { EMAIL_REGEX } from '@/shared/lib/constants'
import { RegistrationContentWrapper } from './RegistrationContentWrapper'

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
    <RegistrationContentWrapper
      image={RegistrationImage}
      title="Добро пожаловать в SkillSwap!"
      description="Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми"
    >
      <form className="mx-auto flex w-full max-w-md flex-col gap-8" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="text"
              autoComplete="email"
              placeholder="Введите email"
              className={emailError && 'border-destructive'}
              value={email}
              onChange={handleEmailChange}
            />
            {emailError && <span className="text-caption text-destructive">{emailError}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Пароль</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Придумайте надёжный пароль"
                value={password}
                onChange={handlePasswordChange}
                className={passwordError && 'border-destructive'}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute top-1/2 right-5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
              >
                {showPassword ? <EyeOff className="size-6" /> : <Eye className="size-6" />}
              </button>
            </div>
            {passwordError ? (
              <span className="text-caption text-destructive">{passwordError}</span>
            ) : (
              <span className="caption text-[#253017]">
                Пароль должен содержать не менее 8 знаков
              </span>
            )}
            {errorForm && <p className="text-caption text-destructive">{errorForm}</p>}
          </div>
        </div>

        <Button
          type="submit"
          disabled={isSumbitForm}
          className="w-full"
          size="lg"
        >
          {isSumbitForm ? 'Проверяем...' : 'Далее'}
        </Button>
      </form>
    </RegistrationContentWrapper>
  )
}

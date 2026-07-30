import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { StepProgress } from '@/shared/ui/step-progress'
import { ROUTES } from '@/shared/lib/constants'
import { checkCredentials } from '@/features/auth/model/checkCredentials'
import { saveAuthUser } from '@/features/auth/model/authUtils'
import { Logo } from '@/shared/ui/logo'
import { RegistrationStep1 } from '@/components/registration/RegistrationStep1'
import {
  RegistrationStep2,
  type IRegisterStep2,
} from '@/components/registration/RegistrationStep2'
import {
  RegistrationStep3,
  type IRegisterStep3,
} from '@/components/registration/RegistrationStep3'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [step2Form, setStep2Form] = useState<IRegisterStep2>({
    avatar: null,
    name: '',
    birthDate: null,
    gender: null,
    city: null,
    categoryId: null,
    subcategoryId: null,
  })
  const [step3Form, setStep3Form] = useState<IRegisterStep3>({
    skillName: '',
    description: '',
    categoryId: null,
    subcategoryId: null,
    images: [],
  })
  const [step, setStep] = useState(1)

  const [formError, setFormError] = useState('')
  const [isSumbitForm, setIsSubmitForm] = useState(false)

  const navigate = useNavigate()

  const onSubmitStep1 = async () => {
    setFormError('')
    setIsSubmitForm(true)

    try {
      const result = await checkCredentials(email, password)

      if (result.status === 'authorized') {
        saveAuthUser({
          id: result.user.id,
          name: result.user.name,
          email: result.user.email,
        })
        navigate(ROUTES.HOME)
        return
      }

      if (result.status === 'wrongPassword') {
        setFormError('Неверный пароль. Проверьте и попробуйте снова.')
        return
      }

      setStep(2)
    } catch {
      setFormError('Произошла ошибка во время запроса, попробуйте ещё раз')
    } finally {
      setIsSubmitForm(false)
    }
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    setFormError('')
  }

  const handlePasswordChange = (value: string) => {
    setPassword(value)
    setFormError('')
  }

  const handleStep2Change = <K extends keyof IRegisterStep2>(
    field: K,
    value: IRegisterStep2[K],
  ) => {
    setStep2Form((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  const handleStep3Change = <K extends keyof IRegisterStep3>(
    field: K,
    value: IRegisterStep3[K],
  ) => {
    setStep3Form((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  const handleSubmitStep2 = () => {
    setStep(3)
  }

  const handleSubmitStep3 = () => {
    console.log('Данные регистрации:', {
      email,
      password,
      ...step2Form,
      skill: step3Form,
    })
    navigate(ROUTES.HOME)
  }

  return (
    <main className="flex min-h-screen flex-col bg-background px-space-md py-space-lg">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between">
        <Logo />
        <div />
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-10 border-none bg-white px-6 py-3"
          onClick={() => navigate(ROUTES.HOME)}
        >
          Закрыть
          <X className="size-4" />
        </Button>
      </div>

      <StepProgress currentStep={step} totalSteps={3} className="mx-auto my-space-xl max-w-xs" />

      {step === 1 && (
        <RegistrationStep1
          email={email}
          password={password}
          errorForm={formError}
          isSumbitForm={isSumbitForm}
          onSetEmail={handleEmailChange}
          onSetPassword={handlePasswordChange}
          onSubmitForm={onSubmitStep1}
        />
      )}

      {step === 2 && (
        <RegistrationStep2
          form={step2Form}
          onChangeForm={handleStep2Change}
          onBack={() => setStep(1)}
          onSubmitForm={handleSubmitStep2}
        />
      )}

      {step === 3 && (
        <RegistrationStep3
          form={step3Form}
          onChangeForm={handleStep3Change}
          onBack={() => setStep(2)}
          onSubmitForm={handleSubmitStep3}
        />
      )}
    </main>
  )
}

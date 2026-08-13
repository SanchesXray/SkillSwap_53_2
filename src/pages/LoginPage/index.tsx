import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { StepProgress } from '@/shared/ui/step-progress'
import { ROUTES } from '@/shared/lib/constants'
import { checkCredentials } from '@/features/auth/model/checkCredentials'
import { saveAuthUser } from '@/features/auth/model/authUtils'
import { getRedirectFrom } from '@/features/auth/ui'
import { registerUser } from '@/api/userApi'
import { Logo } from '@/shared/ui/logo'
import { RegistrationStep1 } from '@/components/Registration/RegistrationStep1'
import { RegistrationStep2 } from '@/components/Registration/RegistrationStep2'
import { RegistrationStep3 } from '@/components/Registration/RegistrationStep3'
import { RegistrationStep4 } from '@/components/Registration/RegistrationStep4'
import { EndRegistrationModal } from '@/components/Registration/EndRegistrationModal'
import { type IRegisterForm, initialRegisterForm } from '@/components/Registration/types'
import {
  saveRegisterFormDraft,
  clearRegisterFormDraft,
} from '@/components/Registration/registerFormStorage'
import { buildRegisterPayload } from '@/components/Registration/buildRegisterPayload'

export default function RegisterPage() {
  const [form, setForm] = useState<IRegisterForm>(initialRegisterForm)
  const [step, setStep] = useState(1)

  const [formError, setFormError] = useState('')
  const [registerError, setRegisterError] = useState('')
  const [isSumbitForm, setIsSubmitForm] = useState(false)
  const [isResultModal, setIsResultModal] = useState(false)
  const [isSuccessModal, setIsSuccessModal] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = getRedirectFrom(location) ?? ROUTES.HOME

  const updateForm = <K extends keyof IRegisterForm>(field: K, value: IRegisterForm[K]) => {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  const onSubmitStep1 = async () => {
    setFormError('')
    setIsSubmitForm(true)

    try {
      const result = await checkCredentials(form.email, form.password)

      if (result.status === 'authorized') {
        saveAuthUser({
          id: result.user.id,
          name: result.user.name,
          email: result.user.email,
        })
        navigate(redirectTo, { replace: true })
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
    updateForm('email', value)
    setFormError('')
  }

  const handlePasswordChange = (value: string) => {
    updateForm('password', value)
    setFormError('')
  }

  const handleSubmitStep2 = () => {
    setStep(3)
  }

  const handleSubmitStep3 = () => {
    console.log('Данные регистрации:', form)
    setIsResultModal(true)
  }

  const handleCloseResultModal = async () => {
    saveRegisterFormDraft(form)
    setRegisterError('')
    setIsSubmitForm(true)

    try {
      const payload = await buildRegisterPayload(form)
      const user = await registerUser(payload)

      saveAuthUser({ id: user.id, name: user.name, email: user.email })
      clearRegisterFormDraft()

      setIsResultModal(false)
      setIsSuccessModal(true)
    } catch (error) {
      setRegisterError(error instanceof Error ? error.message : 'Не удалось завершить регистрацию')
    } finally {
      setIsSubmitForm(false)
    }
  }

  const handleEndRegistration = () => {
    setIsSuccessModal(false)
    navigate(redirectTo, { replace: true })
  };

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
          email={form.email}
          password={form.password}
          errorForm={formError}
          isSumbitForm={isSumbitForm}
          onSetEmail={handleEmailChange}
          onSetPassword={handlePasswordChange}
          onSubmitForm={onSubmitStep1}
        />
      )}

      {step === 2 && (
        <RegistrationStep2
          form={form}
          onChangeForm={updateForm}
          onBack={() => setStep(1)}
          onSubmitForm={handleSubmitStep2}
        />
      )}

      {step === 3 && (
        <RegistrationStep3
          form={form}
          onChangeForm={updateForm}
          onBack={() => setStep(2)}
          onSubmitForm={handleSubmitStep3}
        />
      )}
      <RegistrationStep4
        open={isResultModal}
        onSubmit={handleCloseResultModal}
        onClose={() => setIsResultModal(false)}
        form={form}
        isSubmitting={isSumbitForm}
        error={registerError}
      />
      <EndRegistrationModal open={isSuccessModal} onClose={handleEndRegistration} />
    </main>
  )
}

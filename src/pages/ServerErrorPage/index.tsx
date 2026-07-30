import { Button } from '@/shared/ui/button'
import errorImage from '@/shared/assets/icons/page-error-500.svg'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants';

export default function CreateErrorPage() {
  const navigate = useNavigate();

  const homeOnClick = () => {
    navigate(ROUTES.HOME, {replace: true});
  }
  return (
    <main className="flex flex-col grow items-center justify-center gap-9">
      <img src={errorImage}></img>
      <div className="flex flex-col items-center justify-center">
        <h2 className="tracking-[-0.01em]">На сервере произошла ошибка</h2>
        <p className="tracking-[0.02em]">Попробуйте позже или вернитесь на главную страницу</p>
      </div>
      <div className="flex gap-6">
        <Button
          variant="outline"
          size="lg"
          className="min-w-[216px] tracking-[0.02em] text-base">
            Сообщить об ошибке
        </Button>
        <Button
          size="lg"
          className="min-w-[216px] tracking-[0.02em] text-base"
          onClick={homeOnClick}>
          На главную
        </Button>
      </div>
    </main>
  )
}

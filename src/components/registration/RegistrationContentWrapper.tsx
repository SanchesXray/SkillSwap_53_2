import { ReactNode } from 'react'

interface IRegistrationContentWrapper {
  image: string
  title: string
  description: string
  children: ReactNode
}

export function RegistrationContentWrapper({
  image,
  title,
  description,
  children,
}: IRegistrationContentWrapper): React.JSX.Element {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-space-lg md:grid-cols-2">
      <div className="rounded-3xl bg-card px-[60px] py-[120px] shadow-shadow-sm">{children}</div>

      <div className="hidden flex-col items-center justify-center gap-space-md rounded-3xl bg-white p-space-xl text-center md:flex">
        <img src={image} alt={title} className="max-h-56 w-auto" />
        <h2>{title}</h2>
        <p className="max-w-xs">{description}</p>
      </div>
    </div>
  )
}

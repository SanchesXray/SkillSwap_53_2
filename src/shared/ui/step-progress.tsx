import { cn } from '@/shared/lib/utils'

interface StepProgressProps {
  currentStep: number
  totalSteps: number
  className?: string
}

export function StepProgress({ currentStep, totalSteps, className }: StepProgressProps) {
  return (
    <div className={cn('flex w-full flex-col items-center gap-space-sm', className)}>
      <span className="text-size-sm font-medium text-foreground">
        Шаг {currentStep} из {totalSteps}
      </span>
      <div className="flex gap-2">
        {Array.from({ length: totalSteps }, (_, index) => (
          <span
            key={`registration-step-{${index}`}
            className={cn(
              'h-1 w-10 rounded-full transition-colors',
              index < currentStep ? 'bg-primary' : 'bg-muted',
            )}
          />
        ))}
      </div>
    </div>
  )
}

import { cn } from '@/shared/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'

const MONTH_NAMES = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
]

const WEEKDAY_LABELS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

/** Возвращает 42 даты (6 недель), начиная с понедельника на/до 1-го числа месяца */
function buildCalendarDays(year: number, month: number): Date[] {
  const firstOfMonth = new Date(year, month, 1)
  const startOffset = (firstOfMonth.getDay() + 6) % 7 // 0 = понедельник
  const start = new Date(year, month, 1 - startOffset)

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return date
  })
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false
  return (
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
  )
}

interface CalendarProps {
  month: number
  year: number
  selected: Date | null
  onSelect: (date: Date) => void
  onMonthChange: (month: number) => void
  onYearChange: (year: number) => void
  fromYear?: number
  toYear?: number
  /** Запрещать выбор дат в будущем (полезно для даты рождения) */
  disableFuture?: boolean
}

export function Calendar({
  month,
  year,
  selected,
  onSelect,
  onMonthChange,
  onYearChange,
  fromYear = new Date().getFullYear() - 100,
  toYear = new Date().getFullYear(),
  disableFuture = true,
}: CalendarProps) {
  const days = buildCalendarDays(year, month)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const years = Array.from({ length: toYear - fromYear + 1 }, (_, index) => toYear - index)

  return (
    <div className="flex flex-col gap-space-sm">
      <div className="flex items-center gap-space-sm">
        <Select value={String(month)} onValueChange={(value) => onMonthChange(Number(value))}>
          <SelectTrigger className="h-8 flex-1 text-sm">
            <SelectValue>{(value: string) => MONTH_NAMES[Number(value)]}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {MONTH_NAMES.map((name, index) => (
              <SelectItem key={name} value={String(index)}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={String(year)} onValueChange={(value) => onYearChange(Number(value))}>
          <SelectTrigger className="h-8 w-24 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={String(y)}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-caption text-muted-foreground">
        {WEEKDAY_LABELS.map((label) => (
          <span key={label} className="py-1">
            {label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const outside = day.getMonth() !== month
          const isSelected = isSameDay(day, selected)
          const isDisabled = disableFuture && day.getTime() > today.getTime()

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelect(day)}
              className={cn(
                'flex size-8 items-center justify-center rounded-full text-sm transition-colors',
                outside && 'text-muted-foreground/50',
                !outside && !isSelected && !isDisabled && 'text-foreground hover:bg-muted',
                isSelected && 'bg-primary text-primary-foreground',
                isDisabled && 'cursor-not-allowed opacity-40',
              )}
            >
              {day.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}

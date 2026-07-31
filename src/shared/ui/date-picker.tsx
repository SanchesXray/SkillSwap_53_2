import { useState } from 'react'
import { CalendarIcon } from 'lucide-react'

import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Calendar } from '@/shared/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover'

function formatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}.${month}.${date.getFullYear()}`
}

interface DatePickerProps {
  value: Date | null
  onChange: (date: Date | null) => void
  placeholder?: string
  id?: string
  className?: string
  'aria-invalid'?: boolean
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'дд.мм.гггг',
  id,
  className,
  'aria-invalid': ariaInvalid,
}: DatePickerProps) {
  const today = new Date()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<Date | null>(value)
  const [viewMonth, setViewMonth] = useState((value ?? today).getMonth())
  const [viewYear, setViewYear] = useState((value ?? today).getFullYear())

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      // При открытии подхватываем текущее значение как черновик
      const base = value ?? today
      setDraft(value)
      setViewMonth(base.getMonth())
      setViewYear(base.getFullYear())
    }
    setOpen(nextOpen)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        id={id}
        type="button"
        aria-invalid={ariaInvalid}
        className={cn(
          'flex h-12 w-full items-center justify-between rounded-lg border border-input bg-transparent px-2.5 text-base outline-none transition-colors',
          'focus-visible:border-ring',
          ariaInvalid && 'border-destructive',
          className,
        )}
      >
        <span className={cn(!value && 'text-muted-foreground')}>
          {value ? formatDate(value) : placeholder}
        </span>
        <CalendarIcon className="size-4 text-muted-foreground" />
      </PopoverTrigger>

      <PopoverContent className="w-auto p-space-md">
        <Calendar
          month={viewMonth}
          year={viewYear}
          selected={draft}
          onSelect={setDraft}
          onMonthChange={setViewMonth}
          onYearChange={setViewYear}
        />
        <div className="mt-space-sm grid grid-cols-2 gap-space-sm">
          <Button type="button" variant="outline" className="h-9" onClick={() => setOpen(false)}>
            Отменить
          </Button>
          <Button
            type="button"
            className="h-9"
            onClick={() => {
              onChange(draft)
              setOpen(false)
            }}
          >
            Выбрать
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

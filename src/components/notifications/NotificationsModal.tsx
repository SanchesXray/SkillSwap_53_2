import { useEffect, useState } from 'react'

import { Button } from '@/shared/ui/button'
import { notifications as initialNotifications } from './notifications.data'

type NotificationsModalProps = {
  open: boolean
  onClose: () => void
}

export function NotificationsModal({
  open,
  onClose,
}: NotificationsModalProps) {
  const [notifications, setNotifications] = useState(initialNotifications)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (open) {
      setIsVisible(true)
    }
  }, [open])


  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [onClose])


  function closeModal() {
    setIsVisible(false)

    setTimeout(() => {
      onClose()
    }, 200)
  }


  function readAll() {
    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        isRead: true,
      }))
    )
  }


  function clearRead() {
    setNotifications((prev) =>
      prev.filter((item) => !item.isRead)
    )
  }


  if (!open && !isVisible) {
    return null
  }


  const newNotifications = notifications.filter(
    (notification) => !notification.isRead
  )

  const readNotifications = notifications.filter(
    (notification) => notification.isRead
  )


  return (
    <div
      className={`
        fixed inset-0 z-50 flex justify-end bg-black/20 p-6
        transition-opacity duration-200
        ${open ? 'opacity-100' : 'opacity-0'}
      `}
      onClick={closeModal}
    >

      <div
        className={`
          h-fit w-[520px] rounded-2xl bg-white p-6 shadow-xl
          transition-transform duration-200
          ${open ? 'translate-x-0' : 'translate-x-10'}
        `}
        onClick={(event) => event.stopPropagation()}
      >

        <div className="mb-8 flex items-center justify-between">

          <h2 className="text-2xl font-semibold">
            Новые уведомления
          </h2>


          <Button
            variant="link"
            onClick={readAll}
          >
            Прочитать все
          </Button>

        </div>


        <div className="flex flex-col gap-6">

          {newNotifications.length > 0 ? (
            newNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
              />
            ))
          ) : (
            <p className="text-muted-foreground">
              Нет новых уведомлений
            </p>
          )}

        </div>



        <div className="mt-10 mb-6 flex items-center justify-between">

          <h3 className="text-xl font-semibold">
            Просмотренные
          </h3>


          <Button
            variant="link"
            onClick={clearRead}
          >
            Очистить
          </Button>

        </div>



        <div className="flex flex-col gap-6">

          {readNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
            />
          ))}

        </div>


      </div>

    </div>
  )
}



function NotificationItem({
  notification,
}: {
  notification: {
    user: string
    message: string
    date: string
  }
}) {

  return (
    <div className="flex gap-4">

      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EEF5E5] text-xl">
        💡
      </div>


      <div className="flex-1">

        <div className="flex justify-between gap-4">

          <p className="text-sm">

            <span className="font-semibold">
              {notification.user}
            </span>{' '}

            {notification.message}

          </p>


          <span className="text-sm text-muted-foreground">
            {notification.date}
          </span>

        </div>



        <p className="mt-1 text-sm text-muted-foreground">
          Перейдите в профиль, чтобы обсудить детали
        </p>



        <Button
          variant="default"
          className="mt-4 bg-[#A8D86E] text-black hover:bg-[#9ccc5d]"
        >
          Перейти
        </Button>


      </div>

    </div>
  )
}
import { useEffect, useState } from "react";

import { Button } from "@/shared/ui/button";

import { NotificationItem } from "./NotificationItem";
import { notifications as initialNotifications } from "./notifications.data";

type NotificationsModalProps = {
  onClose: () => void;
};

export function NotificationsModal({
  onClose,
}: NotificationsModalProps) {
  const [notifications, setNotifications] = useState(initialNotifications);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  const { newNotifications, readNotifications } = notifications.reduce(
    (acc, notification) => {
      if (notification.isRead) {
        acc.readNotifications.push(notification);
      } else {
        acc.newNotifications.push(notification);
      }

      return acc;
    },
    {
      newNotifications: [] as typeof notifications,
      readNotifications: [] as typeof notifications,
    },
  );

  function readAll() {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        isRead: true,
      })),
    );
  }

  function clearRead() {
    setNotifications((prev) =>
      prev.filter((notification) => !notification.isRead),
    );
  }

  return (
    <div className="fixed inset-0 z-1 flex justify-end p-6" onClick={onClose}>
      <div
        className="h-fit w-[520px] rounded-2xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            Новые уведомления
          </h2>

          <Button variant="link" onClick={readAll}>
            Прочитать все
          </Button>
        </div>

        <div className="flex flex-col gap-6">
          {newNotifications.length ? (
            newNotifications.map((notification) => (
              <NotificationItem
                key={`new-${notification.id}`}
                notification={notification}
                showButton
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

          <Button variant="link" onClick={clearRead}>
            Очистить
          </Button>
        </div>

        <div className="flex flex-col gap-6">
          {readNotifications.map((notification) => (
            <NotificationItem
              key={`read-${notification.id}`}
              notification={notification}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
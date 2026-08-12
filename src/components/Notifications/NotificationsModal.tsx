import { useEffect, useState } from "react";

import { getUserNotifications, markAllAsRead } from "@/api/notificationApi";
import { getAuthUser } from "@/features/auth/model/authUtils";
import type { Notification } from "@/shared/types";
import { Button } from "@/shared/ui/button";

import { NotificationItem } from "./NotificationItem";

type NotificationsModalProps = {
  onClose: () => void;
};

export function NotificationsModal({
  onClose,
}: NotificationsModalProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getAuthUser();

    if (!user) {
      onClose();
      return;
    }

    const userId = user.id;

    async function loadNotifications() {
      try {
        const response = await getUserNotifications(userId);
        setNotifications(response.items);
      } catch (error) {
        console.error("Ошибка загрузки уведомлений:", error);
      } finally {
        setLoading(false);
      }
    }

    loadNotifications();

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

  const newNotifications = notifications.filter(
    (notification) => !notification.read,
  );

  const readNotifications = notifications.filter(
    (notification) => notification.read,
  );

  async function readAll() {
    const user = getAuthUser();

    if (!user) return;

    try {
      await markAllAsRead(user.id);

      setNotifications((prev) =>
        prev.map((notification) => ({
          ...notification,
          read: true,
        })),
      );
    } catch (error) {
      console.error(error);
    }
  }

  function clearRead() {
    setNotifications((prev) =>
      prev.filter((notification) => !notification.read),
    );
  }

  return (
    <div className="fixed inset-0 isolate z-50 flex justify-end p-6" onClick={onClose}>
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

        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <>
            <div className="flex flex-col gap-6">
              {newNotifications.length ? (
                newNotifications.map((notification) => (
                  <NotificationItem
                    key={notification.id}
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
                  key={notification.id}
                  notification={notification}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
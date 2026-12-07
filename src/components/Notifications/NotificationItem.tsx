import { useNavigate } from "react-router-dom";

import type { Notification } from "@/shared/types";
import { Button } from "@/shared/ui/button";

type NotificationItemProps = {
  notification: Notification;
};

export function NotificationItem({
  notification,
}: NotificationItemProps) {
  const navigate = useNavigate();

  const handleGoToSkill = () => {
    if (!notification.skillId) return;

    const search = notification.skillAuthorId
      ? `?authorId=${encodeURIComponent(notification.skillAuthorId)}`
      : "";

    navigate(`/skill/${notification.skillId}${search}`);
  };

  return (
    <div className={`flex gap-4`}>
      <div className="flex size-10 shrink-0 items-center justify-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
          <img
            src={`${import.meta.env.BASE_URL}assets/light-bulb-icon.svg`}
            alt="Иконка уведомления"
            className="h-6 w-6"
          />
        </div>
      </div>

      <div className="flex-1">
        <div className="flex justify-between gap-4">
          <div>
            {notification.title && (
              <p className="text-sm font-medium">{notification.title}</p>
            )}
            <p className="text-sm">{notification.message}</p>
          </div>
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            {new Date(notification.createdAt).toLocaleDateString("ru-RU")}
          </span>
        </div>

        {notification.details && (
          <p className="mt-1 text-sm text-muted-foreground">
            {notification.details}
          </p>
        )}

        {!notification.read && (
          <Button
            variant="default"
            className="mt-4 bg-[#A8D86E] text-black hover:bg-[#9ccc5d]"
            onClick={handleGoToSkill}
          >
            Перейти
          </Button>
        )}
      </div>
    </div>
  );
}
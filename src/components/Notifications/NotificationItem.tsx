import type { Notification } from "@/shared/types";
import { Button } from "@/shared/ui/button";

type NotificationItemProps = {
  notification: Notification;
  showButton?: boolean;
};

export function NotificationItem({
  notification,
  showButton = false,
}: NotificationItemProps) {
  return (
    <div className="flex gap-4">
      <div className="flex size-10 shrink-0 items-center justify-center">
        <img
          src="/assets/light-bulb-icon.svg"
          alt="Иконка уведомления"
        />
      </div>

      <div className="flex-1">
        <div className="flex justify-between gap-4">
          <p className="text-sm">
            {notification.message}
          </p>

          <span className="text-sm text-muted-foreground">
            {new Date(notification.createdAt).toLocaleDateString("ru-RU")}
          </span>
        </div>

        <p className="mt-1 text-sm text-muted-foreground">
          {notification.details}
        </p>

        {showButton && (
          <Button
            variant="default"
            className="mt-4 bg-[#A8D86E] text-black hover:bg-[#9ccc5d]"
          >
            Перейти
          </Button>
        )}
      </div>
    </div>
  );
}
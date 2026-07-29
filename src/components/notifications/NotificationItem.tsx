import lightBulbIcon from "@/shared/assets/icons/light-bulb-icon.svg";
import { Button } from "@/shared/ui/button";

type NotificationItemProps = {
  notification: {
    user: string;
    message: string;
    date: string;
  };
  showButton?: boolean;
};

export function NotificationItem({
  notification,
  showButton = false,
}: NotificationItemProps) {
  return (
    <div className="flex gap-4">
      <div className="flex size-10 shrink-0 items-center justify-center">
        <img src={lightBulbIcon} alt="Иконка уведомления" />
      </div>

      <div className="flex-1">
        <div className="flex justify-between gap-4">
          <p className="text-sm">
            <span className="font-semibold">{notification.user}</span>{" "}
            {notification.message}
          </p>

          <span className="text-sm text-muted-foreground">
            {notification.date}
          </span>
        </div>

        <p className="mt-1 text-sm text-muted-foreground">
          Перейдите в профиль, чтобы обсудить детали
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
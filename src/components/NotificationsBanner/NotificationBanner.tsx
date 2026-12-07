import { Button } from "@/shared/ui/button";

import { notifications } from "./notifications.data";

export function NotificationBanner() {
  return (
    <div className="mt-6 flex flex-col gap-3">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="w-[324px] rounded-2xl bg-[#E9F3D8] px-4 py-3 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-1 gap-3">
              <img
                src={`${import.meta.env.BASE_URL}assets/light-bulb-icon.svg`}
                alt="Уведомление"
                className="mt-1 h-5 w-5 shrink-0"
              />

              <div className="flex-1">
                <p className="text-sm leading-5 text-[#253017]">
                  <span className="font-semibold">
                    {notification.user}
                  </span>{" "}
                  предлагает вам обмен
                </p>

                {notification.hasButton && (
                  <Button
                    variant="default"
                    className="mt-3 h-8 bg-[#C8E59A] px-4 text-[#253017] hover:bg-[#B8DA88]"
                  >
                    Перейти
                  </Button>
                )}
              </div>
            </div>

            <button
              type="button"
              className="text-lg leading-none text-[#69735D] opacity-60 transition-opacity hover:opacity-100"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
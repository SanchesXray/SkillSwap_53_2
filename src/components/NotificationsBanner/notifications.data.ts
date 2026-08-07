export type NotificationBannerItem = {
  id: number;
  user: string;
  hasButton?: boolean;
};

export const notifications: NotificationBannerItem[] = [
  {
    id: 1,
    user: "Олег",
  },
  {
    id: 2,
    user: "Олег",
    hasButton: true,
  },
  {
    id: 3,
    user: "Олег",
  },
];
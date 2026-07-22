export type NotificationData = {
  orderUpdates: boolean;
  promotions: boolean;
  accountActivity: boolean;
  weeklyNewsletter: boolean;
  pushNotifications: boolean;
  smsAlerts: boolean;
};

type NotificationsSectionProps = {
  notifications: NotificationData;
  onChange: (updated: NotificationData) => void;
};

export function NotificationsSection({ notifications, onChange }: NotificationsSectionProps) {
  const notificationItems = [
    {
      key: "orderUpdates",
      title: "Order & Shipping Updates",
      desc: "Receive real-time notifications about order confirmations and tracking.",
    },
    {
      key: "promotions",
      title: "Deals & Promotions",
      desc: "Get alerts on exclusive sales, coupon codes, and price drops.",
    },
    {
      key: "accountActivity",
      title: "Account Activity & Security",
      desc: "Important notices regarding login attempts and password changes.",
    },
    {
      key: "weeklyNewsletter",
      title: "Weekly Product Digest",
      desc: "Curated list of trending items and personalized recommendations.",
    },
    {
      key: "pushNotifications",
      title: "Browser Push Notifications",
      desc: "Allow instant pop-up notifications in your web browser.",
    },
  ] as const;

  return (
    <div className="space-y-6 rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-800 p-6 shadow-sm sm:p-8">
      <div className="border-b border-gray-100 dark:border-slate-700/60 pb-5">
        <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">Notification Preferences</h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
          Choose when and how you want to be notified about store updates and orders.
        </p>
      </div>

      <div className="space-y-4">
        {notificationItems.map((item) => {
          const isChecked = notifications[item.key as keyof NotificationData];
          return (
            <div
              key={item.key}
              className="flex items-center justify-between rounded-xl border border-gray-100 dark:border-slate-700/60 p-4 transition hover:bg-gray-50/50 dark:hover:bg-slate-700/40"
            >
              <div className="pr-4">
                <h4 className="font-semibold text-gray-900 dark:text-slate-100">{item.title}</h4>
                <p className="text-xs text-gray-500 dark:text-slate-400">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) =>
                    onChange({
                      ...notifications,
                      [item.key]: e.target.checked,
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 dark:after:border-slate-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600 dark:peer-checked:bg-emerald-500"></div>
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
}

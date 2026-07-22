import { Key } from "lucide-react";

export type PasswordsData = {
  currentPassword: "";
  newPassword: "";
  confirmPassword: "";
};

type SecuritySectionProps = {
  passwords: PasswordsData;
  twoFactor: boolean;
  onPasswordsChange: (passwords: PasswordsData) => void;
  onTwoFactorChange: (enabled: boolean) => void;
};

export function SecuritySection({
  passwords,
  twoFactor,
  onPasswordsChange,
  onTwoFactorChange,
}: SecuritySectionProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-800 p-6 shadow-sm sm:p-8">
      <div className="border-b border-gray-100 dark:border-slate-700/60 pb-5">
        <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">Security Settings</h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
          Update your password and enhance your account protection.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900 dark:text-slate-100 flex items-center gap-2">
          <Key size={18} className="text-green-600 dark:text-emerald-400" /> Change Password
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-slate-300">Current Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={passwords.currentPassword}
              onChange={(e) =>
                onPasswordsChange({ ...passwords, currentPassword: e.target.value as any })
              }
              className="mt-1 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-slate-300">New Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={passwords.newPassword}
              onChange={(e) =>
                onPasswordsChange({ ...passwords, newPassword: e.target.value as any })
              }
              className="mt-1 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-slate-300">Confirm New Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={passwords.confirmPassword}
              onChange={(e) =>
                onPasswordsChange({ ...passwords, confirmPassword: e.target.value as any })
              }
              className="mt-1 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
            />
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100 dark:border-slate-700/60">
        <div className="flex items-center justify-between rounded-xl border border-gray-100 dark:border-slate-700/60 p-4">
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-slate-100">Two-Factor Authentication (2FA)</h4>
            <p className="text-xs text-gray-500 dark:text-slate-400">
              Add an extra layer of security to your account with authenticator apps.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={twoFactor}
              onChange={(e) => onTwoFactorChange(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 dark:after:border-slate-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600 dark:peer-checked:bg-emerald-500"></div>
          </label>
        </div>
      </div>
    </div>
  );
}

import { DollarSign, Globe, Sun, Moon, Laptop } from "lucide-react";

export type PreferencesData = {
  currency: string;
  language: string;
  theme: string;
  defaultView: string;
};

type PreferencesSectionProps = {
  preferences: PreferencesData;
  onChange: (updated: PreferencesData) => void;
};

export function PreferencesSection({ preferences, onChange }: PreferencesSectionProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-800 p-6 shadow-sm sm:p-8">
      <div className="border-b border-gray-100 dark:border-slate-700/60 pb-5">
        <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">Regional & Store Preferences</h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
          Customize your shopping currency, language, and display layout.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 flex items-center gap-1.5">
            <DollarSign size={16} className="text-gray-500 dark:text-slate-400" />
            Preferred Currency
          </label>
          <select
            value={preferences.currency}
            onChange={(e) => onChange({ ...preferences, currency: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 transition focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
          >
            <option value="USD ($)" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">USD ($) - US Dollar</option>
            <option value="EUR (€)" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">EUR (€) - Euro</option>
            <option value="GBP (£)" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">GBP (£) - British Pound</option>
            <option value="CAD ($)" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">CAD ($) - Canadian Dollar</option>
            <option value="JPY (¥)" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">JPY (¥) - Japanese Yen</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 flex items-center gap-1.5">
            <Globe size={16} className="text-gray-500 dark:text-slate-400" />
            Language
          </label>
          <select
            value={preferences.language}
            onChange={(e) => onChange({ ...preferences, language: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 transition focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
          >
            <option value="English (US)" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">English (US)</option>
            <option value="Spanish" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">Spanish (Español)</option>
            <option value="French" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">French (Français)</option>
            <option value="German" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">German (Deutsch)</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-slate-300">App Theme</label>
        <div className="grid grid-cols-3 gap-4">
          {[
            { id: "light", label: "Light", icon: <Sun size={18} /> },
            { id: "dark", label: "Dark", icon: <Moon size={18} /> },
            { id: "system", label: "System", icon: <Laptop size={18} /> },
          ].map((theme) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => onChange({ ...preferences, theme: theme.id })}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-sm font-medium transition cursor-pointer ${
                preferences.theme === theme.id
                  ? "border-green-600 dark:border-emerald-500 bg-green-50/50 dark:bg-emerald-950/40 text-green-700 dark:text-emerald-400 ring-2 ring-green-600/20 dark:ring-emerald-500/20"
                  : "border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:border-gray-300 dark:hover:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700/50"
              }`}
            >
              {theme.icon}
              <span>{theme.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

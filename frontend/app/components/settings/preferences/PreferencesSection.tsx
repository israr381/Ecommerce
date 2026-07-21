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
    <div className="space-y-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-xl font-bold text-gray-900">Regional & Store Preferences</h2>
        <p className="mt-1 text-sm text-gray-500">
          Customize your shopping currency, language, and display layout.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 flex items-center gap-1.5">
            <DollarSign size={16} className="text-gray-500" />
            Preferred Currency
          </label>
          <select
            value={preferences.currency}
            onChange={(e) => onChange({ ...preferences, currency: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 transition focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
          >
            <option value="USD ($)">USD ($) - US Dollar</option>
            <option value="EUR (€)">EUR (€) - Euro</option>
            <option value="GBP (£)">GBP (£) - British Pound</option>
            <option value="CAD ($)">CAD ($) - Canadian Dollar</option>
            <option value="JPY (¥)">JPY (¥) - Japanese Yen</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 flex items-center gap-1.5">
            <Globe size={16} className="text-gray-500" />
            Language
          </label>
          <select
            value={preferences.language}
            onChange={(e) => onChange({ ...preferences, language: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 transition focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
          >
            <option value="English (US)">English (US)</option>
            <option value="Spanish">Spanish (Español)</option>
            <option value="French">French (Français)</option>
            <option value="German">German (Deutsch)</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <label className="block text-sm font-medium text-gray-700">App Theme</label>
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
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-sm font-medium transition cursor-pointer ${preferences.theme === theme.id
                ? "border-green-600 bg-green-50/50 text-green-700 ring-2 ring-green-600/20"
                : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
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

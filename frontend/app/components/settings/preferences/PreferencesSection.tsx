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
    <div className="space-y-6 rounded-2xl border border-theme-border-subtle bg-theme-surface p-6 shadow-sm sm:p-8">
      <div className="border-b border-theme-border-subtle pb-5">
        <h2 className="text-xl font-bold text-theme-text-primary">Regional & Store Preferences</h2>
        <p className="mt-1 text-sm text-theme-text-muted">
          Customize your shopping currency, language, and display layout.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-theme-text-secondary flex items-center gap-1.5">
            <DollarSign size={16} className="text-theme-text-muted" />
            Preferred Currency
          </label>
          <select
            value={preferences.currency}
            onChange={(e) => onChange({ ...preferences, currency: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-theme-input-border bg-theme-input px-4 py-2.5 text-sm text-theme-text-primary transition focus:border-green-600 focus:bg-theme-surface focus:outline-none focus:ring-2 focus:ring-green-600/20"
          >
            <option value="USD ($)" className="bg-theme-surface text-theme-text-primary">USD ($) - US Dollar</option>
            <option value="EUR (€)" className="bg-theme-surface text-theme-text-primary">EUR (€) - Euro</option>
            <option value="GBP (£)" className="bg-theme-surface text-theme-text-primary">GBP (£) - British Pound</option>
            <option value="CAD ($)" className="bg-theme-surface text-theme-text-primary">CAD ($) - Canadian Dollar</option>
            <option value="JPY (¥)" className="bg-theme-surface text-theme-text-primary">JPY (¥) - Japanese Yen</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-theme-text-secondary flex items-center gap-1.5">
            <Globe size={16} className="text-theme-text-muted" />
            Language
          </label>
          <select
            value={preferences.language}
            onChange={(e) => onChange({ ...preferences, language: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-theme-input-border bg-theme-input px-4 py-2.5 text-sm text-theme-text-primary transition focus:border-green-600 focus:bg-theme-surface focus:outline-none focus:ring-2 focus:ring-green-600/20"
          >
            <option value="English (US)" className="bg-theme-surface text-theme-text-primary">English (US)</option>
            <option value="Spanish" className="bg-theme-surface text-theme-text-primary">Spanish (Español)</option>
            <option value="French" className="bg-theme-surface text-theme-text-primary">French (Français)</option>
            <option value="German" className="bg-theme-surface text-theme-text-primary">German (Deutsch)</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <label className="block text-sm font-medium text-theme-text-secondary">App Theme</label>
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
                  ? "border-theme-accent-border bg-theme-accent text-theme-accent-text ring-2 ring-theme-accent-border/20 font-semibold"
                  : "border-theme-border bg-theme-surface text-theme-text-secondary hover:border-theme-border hover:bg-theme-surface-hover"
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

import { useState } from "react";
import {
  User,
  Store,
  Bell,
  Shield,
  CheckCircle2,
  Save,
  Camera,
  Key,
  Globe,
  DollarSign,
  Moon,
  Sun,
  Laptop,
} from "lucide-react";
import { Button } from "./Button";

type SettingsPageProps = {
  username?: string;
};

type TabType = "profile" | "preferences" | "notifications" | "security";

type TabItem = {
  id: TabType;
  label: string;
  icon: React.ReactNode;
  whitespaceNowrap?: boolean;
};

const tabs: TabItem[] = [
  { id: "profile", label: "Profile & Account", icon: <User size={18} className="shrink-0" />, whitespaceNowrap: true },
  { id: "preferences", label: "Store Preferences", icon: <Store size={18} className="shrink-0" /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={18} className="shrink-0" /> },
  { id: "security", label: "Security & Privacy", icon: <Shield size={18} className="shrink-0" /> },
];

export function SettingsPage({ username = "User" }: SettingsPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>("profile");
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Profile Form state
  const [profileData, setProfileData] = useState({
    fullName: "Alex Johnson",
    username: username || "alexj",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 234-5678",
    bio: "E-commerce enthusiast & frequent shopper.",
  });

  // Preferences Form state
  const [preferences, setPreferences] = useState({
    currency: "USD ($)",
    language: "English (US)",
    theme: "light",
    defaultView: "grid",
  });

  // Notifications state
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotions: true,
    accountActivity: true,
    weeklyNewsletter: false,
    pushNotifications: true,
    smsAlerts: false,
  });

  // Security Form state
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [twoFactor, setTwoFactor] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 3500);
  };

  return (
    <div className=" space-y-8 pb-16">
      {/* Top Banner */}
      <div className="flex flex-col gap-2 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Account Settings
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your store preferences, personal details, notifications, and security settings.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800 border border-emerald-200 shadow-sm animate-fade-in">
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
            <span>Settings saved successfully!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Navigation Sidebar / Tabs */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1.5 rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition cursor-pointer whitespace-nowrap ${activeTab === tab.id
                  ? "bg-green-50 text-green-700 shadow-xs"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Tab Content Container */}
        <main className="lg:col-span-9">
          <form onSubmit={handleSave} className="space-y-6">
            {/* 1. PROFILE & ACCOUNT TAB */}
            {activeTab === "profile" && (
              <div className="space-y-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
                <div className="border-b border-gray-100 pb-5">
                  <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Update your avatar and public profile information.
                  </p>
                </div>

                {/* Avatar Section */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-2xl font-bold text-white shadow-md">
                      {profileData.fullName.charAt(0)}
                    </div>
                    <button
                      type="button"
                      className="absolute -bottom-1.5 -right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-700 shadow-md border border-gray-200 hover:bg-gray-50 cursor-pointer"
                      title="Change avatar"
                    >
                      <Camera size={15} />
                    </button>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{profileData.fullName}</h3>
                    <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 2MB</p>
                    <div className="mt-2 flex gap-2">
                      <Button variant="secondary" type="button" className="text-xs py-1.5 px-3">
                        Upload Photo
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input
                      type="text"
                      value={profileData.fullName}
                      onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                      className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 transition focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Username</label>
                    <input
                      type="text"
                      value={profileData.username}
                      onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                      className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 transition focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 transition focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                    <input
                      type="text"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 transition focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Bio</label>
                  <textarea
                    rows={3}
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 transition focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
                  />
                </div>
              </div>
            )}

            {/* 2. STORE PREFERENCES TAB */}
            {activeTab === "preferences" && (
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
                      onChange={(e) => setPreferences({ ...preferences, currency: e.target.value })}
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
                      onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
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
                        onClick={() => setPreferences({ ...preferences, theme: theme.id })}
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
            )}

            {/* 3. NOTIFICATIONS TAB */}
            {activeTab === "notifications" && (
              <div className="space-y-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
                <div className="border-b border-gray-100 pb-5">
                  <h2 className="text-xl font-bold text-gray-900">Notification Preferences</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Choose when and how you want to be notified about store updates and orders.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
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
                  ].map((item) => {
                    const isChecked = notifications[item.key as keyof typeof notifications];
                    return (
                      <div
                        key={item.key}
                        className="flex items-center justify-between rounded-xl border border-gray-100 p-4 transition hover:bg-gray-50/50"
                      >
                        <div className="pr-4">
                          <h4 className="font-semibold text-gray-900">{item.title}</h4>
                          <p className="text-xs text-gray-500">{item.desc}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer shrink-0">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) =>
                              setNotifications({
                                ...notifications,
                                [item.key]: e.target.checked,
                              })
                            }
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. SECURITY & PRIVACY TAB */}
            {activeTab === "security" && (
              <div className="space-y-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
                <div className="border-b border-gray-100 pb-5">
                  <h2 className="text-xl font-bold text-gray-900">Security Settings</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Update your password and enhance your account protection.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Key size={18} className="text-green-600" /> Change Password
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Current Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={passwords.currentPassword}
                        onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                        className="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={passwords.newPassword}
                        onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                        className="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={passwords.confirmPassword}
                        onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                        className="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between rounded-xl border border-gray-100 p-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Two-Factor Authentication (2FA)</h4>
                      <p className="text-xs text-gray-500">
                        Add an extra layer of security to your account with authenticator apps.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input
                        type="checkbox"
                        checked={twoFactor}
                        onChange={(e) => setTwoFactor(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Save Action Button */}
            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                variant="green"
                className="flex items-center gap-2 py-3 px-6 text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <Save size={18} />
                <span>Save Changes</span>
              </Button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

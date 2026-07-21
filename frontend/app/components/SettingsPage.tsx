import { useState } from "react";
import { User, Store, Bell, Shield, CheckCircle2, Save } from "lucide-react";
import { Button } from "./Button";
import { ProfileSection, type ProfileData } from "./settings/profile/ProfileSection";
import { PreferencesSection, type PreferencesData } from "./settings/preferences/PreferencesSection";
import { NotificationsSection, type NotificationData } from "./settings/notifications/NotificationsSection";
import { SecuritySection, type PasswordsData } from "./settings/security/SecuritySection";

type SettingsPageProps = {
  username?: string;
};

type TabType = "profile" | "preferences" | "notifications" | "security";

type TabItem = {
  id: TabType;
  label: string;
  icon: React.ReactNode;
};

const tabs: TabItem[] = [
  { id: "profile", label: "Profile & Account", icon: <User size={18} className="shrink-0" /> },
  { id: "preferences", label: "Store Preferences", icon: <Store size={18} className="shrink-0" /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={18} className="shrink-0" /> },
  { id: "security", label: "Security & Privacy", icon: <Shield size={18} className="shrink-0" /> },
];

export function SettingsPage({ username = "User" }: SettingsPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>("profile");
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Profile Form state
  const [profileData, setProfileData] = useState<ProfileData>({
    fullName: "Alex Johnson",
    username: username || "alexj",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 234-5678",
    bio: "E-commerce enthusiast & frequent shopper.",
  });

  // Preferences Form state
  const [preferences, setPreferences] = useState<PreferencesData>({
    currency: "USD ($)",
    language: "English (US)",
    theme: "light",
    defaultView: "grid",
  });

  // Notifications state
  const [notifications, setNotifications] = useState<NotificationData>({
    orderUpdates: true,
    promotions: true,
    accountActivity: true,
    weeklyNewsletter: false,
    pushNotifications: true,
    smsAlerts: false,
  });

  // Security Form state
  const [passwords, setPasswords] = useState<PasswordsData>({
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
    <div className="space-y-8 pb-16">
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
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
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
            {activeTab === "profile" && (
              <ProfileSection profileData={profileData} onChange={setProfileData} />
            )}

            {activeTab === "preferences" && (
              <PreferencesSection preferences={preferences} onChange={setPreferences} />
            )}

            {activeTab === "notifications" && (
              <NotificationsSection notifications={notifications} onChange={setNotifications} />
            )}

            {activeTab === "security" && (
              <SecuritySection
                passwords={passwords}
                twoFactor={twoFactor}
                onPasswordsChange={setPasswords}
                onTwoFactorChange={setTwoFactor}
              />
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

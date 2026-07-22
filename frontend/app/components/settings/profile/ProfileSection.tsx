import { Camera } from "lucide-react";
import { Button } from "../../Button";

export type ProfileData = {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  bio: string;
};

type ProfileSectionProps = {
  profileData: ProfileData;
  onChange: (updated: ProfileData) => void;
};

export function ProfileSection({ profileData, onChange }: ProfileSectionProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-800 p-6 shadow-sm sm:p-8">
      <div className="border-b border-gray-100 dark:border-slate-700/60 pb-5">
        <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">Personal Information</h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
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
            className="absolute -bottom-1.5 -right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-slate-700 text-gray-700 dark:text-slate-200 shadow-md border border-gray-200 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-600 cursor-pointer"
            title="Change avatar"
          >
            <Camera size={15} />
          </button>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-slate-100">{profileData.fullName}</h3>
          <p className="text-xs text-gray-500 dark:text-slate-400">JPG, GIF or PNG. Max size of 2MB</p>
          <div className="mt-2 flex gap-2">
            <Button variant="secondary" type="button" className="text-xs py-1.5 px-3">
              Upload Photo
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300">Full Name</label>
          <input
            type="text"
            value={profileData.fullName}
            onChange={(e) => onChange({ ...profileData, fullName: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 transition focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300">Username</label>
          <input
            type="text"
            value={profileData.username}
            onChange={(e) => onChange({ ...profileData, username: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 transition focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300">Email Address</label>
          <input
            type="email"
            value={profileData.email}
            onChange={(e) => onChange({ ...profileData, email: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 transition focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300">Phone Number</label>
          <input
            type="text"
            value={profileData.phone}
            onChange={(e) => onChange({ ...profileData, phone: e.target.value })}
            className="mt-1.5 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 transition focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-slate-300">Bio</label>
        <textarea
          rows={3}
          value={profileData.bio}
          onChange={(e) => onChange({ ...profileData, bio: e.target.value })}
          className="mt-1.5 block w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 transition focus:border-green-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-green-600/20"
        />
      </div>
    </div>
  );
}

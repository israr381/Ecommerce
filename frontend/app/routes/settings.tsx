import type { Route } from "./+types/settings";
import { Navigate, useOutletContext } from "react-router";

import { SettingsPage } from "../components/SettingsPage";

type AuthContext = {
  isLoggedIn: boolean;
  username: string;
  onOpenLogin: () => void;
  onOpenSignup: () => void;
};

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Settings | E-commerce" },
    { name: "description", content: "Manage your account and store preferences" },
  ];
}

export default function Settings() {
  const { isLoggedIn, username } = useOutletContext<AuthContext>();

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="px-6 py-10">
      <SettingsPage username={username} />
    </main>
  );
}

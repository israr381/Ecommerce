import type { Route } from "./+types/home";
import { useOutletContext } from "react-router";

import { StoreLanding } from "../components/StoreLanding";

type AuthContext = {
  isLoggedIn: boolean;
  username: string;
  onOpenLogin: () => void;
  onOpenSignup: () => void;
};

export function meta({}: Route.MetaArgs) {
  return [
    { title: "E-commerce Home" },
    { name: "description", content: "Welcome to the E-commerce app" },
  ];
}

export default function Home() {
  const { isLoggedIn, username, onOpenLogin, onOpenSignup } = useOutletContext<AuthContext>();

  if (!isLoggedIn) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10">
        <StoreLanding onLogin={onOpenLogin} onSignUp={onOpenSignup} />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <section className="rounded-xl border border-green-200 bg-green-50 p-6">
        <h2 className="text-2xl font-bold text-green-800">Welcome back, {username}!</h2>
        <p className="mt-2 text-green-700">
          You are logged in successfully. Start exploring products.
        </p>
      </section>
    </main>
  );
}

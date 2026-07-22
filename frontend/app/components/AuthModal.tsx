import { Button } from "./Button";
import { useState, type FormEvent } from "react";

import { login, register, type AuthSuccessPayload } from "../api/auth/auth.api";

type AuthModalProps = {
  mode: "login" | "signup";
  onClose: () => void;
  onAuthSuccess: (payload: AuthSuccessPayload) => void;
};

export function AuthModal({ mode, onClose, onAuthSuccess }: AuthModalProps) {
  const isLogin = mode === "login";
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      if (isLogin) {
        const result = await login({ email, password });
        onAuthSuccess({
          username: result.username,
          accessToken: result.access_token,
          expiresInSeconds: result.expires_in,
        });
      } else {
        const result = await register({ username, email, password });
        onAuthSuccess({ username: result.username });
      }
      onClose();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">
            {isLogin ? "Login" : "Sign Up"}
          </h2>
          <Button variant="close" onClick={onClose}>
            Close
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <label className="block text-sm font-medium text-gray-800 dark:text-slate-200">
              Username
              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
                className="mt-1 w-full rounded-md border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </label>
          )}

          <label className="block text-sm font-medium text-gray-800 dark:text-slate-200">
            Email
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="mt-1 w-full rounded-md border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </label>

          <label className="block text-sm font-medium text-gray-800 dark:text-slate-200">
            Password
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="mt-1 w-full rounded-md border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </label>

          {errorMessage && <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>}

          <Button
            type="submit"
            variant="submit"
            disabled={loading}
            className="w-full"
          >
            {loading ? "Please wait..." : isLogin ? "Login" : "Create Account"}
          </Button>
        </form>
      </div>
    </div>
  );
}

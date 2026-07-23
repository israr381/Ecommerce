import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { useCallback, useEffect, useState } from "react";

import type { Route } from "./+types/root";
import "./app.css";
import type { AuthSuccessPayload } from "./api/auth/auth.api";
import { AuthModal } from "./components/AuthModal";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";

const AUTH_USERNAME_KEY = "auth_username";
const AUTH_TOKEN_KEY = "auth_token";
const AUTH_EXPIRES_AT_KEY = "auth_expires_at";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

import { ThemeProvider } from "./context/ThemeContext";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

type AuthContext = {
  isLoggedIn: boolean;
  username: string;
  onOpenLogin: () => void;
  onOpenSignup: () => void;
};

export default function App() {
  const [username, setUsername] = useState("");
  const [activeModal, setActiveModal] = useState<"login" | "signup" | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const isLoggedIn = username.length > 0;

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_USERNAME_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_EXPIRES_AT_KEY);
    setUsername("");
  }, []);

  useEffect(() => {
    const rawExpiry = localStorage.getItem(AUTH_EXPIRES_AT_KEY);
    if (rawExpiry) {
      const expiresAt = parseInt(rawExpiry, 10);
      if (Number.isFinite(expiresAt) && Date.now() >= expiresAt) {
        localStorage.removeItem(AUTH_USERNAME_KEY);
        localStorage.removeItem(AUTH_TOKEN_KEY);
        localStorage.removeItem(AUTH_EXPIRES_AT_KEY);
        setIsCheckingAuth(false);
        return;
      }
    }
    const storedUser = localStorage.getItem(AUTH_USERNAME_KEY);
    if (storedUser) {
      setUsername(storedUser);
    }
    setIsCheckingAuth(false);
  }, []);

  useEffect(() => {
    function onVisible() {
      if (document.visibilityState !== "visible") return;
      const raw = localStorage.getItem(AUTH_EXPIRES_AT_KEY);
      if (raw && Date.now() >= parseInt(raw, 10)) {
        logout();
      }
    }
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [logout]);

  useEffect(() => {
    if (!username) return;
    const raw = localStorage.getItem(AUTH_EXPIRES_AT_KEY);
    if (!raw) return;
    const expiresAt = parseInt(raw, 10);
    if (!Number.isFinite(expiresAt)) return;
    const delay = expiresAt - Date.now();
    if (delay <= 0) {
      logout();
      return;
    }
    const id = window.setTimeout(logout, delay);
    return () => window.clearTimeout(id);
  }, [username, logout]);

  function handleAuthSuccess(payload: AuthSuccessPayload) {
    if (payload.accessToken != null && payload.expiresInSeconds != null) {
      localStorage.setItem(AUTH_TOKEN_KEY, payload.accessToken);
      localStorage.setItem(
        AUTH_EXPIRES_AT_KEY,
        String(Date.now() + payload.expiresInSeconds * 1000),
      );
    } else {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_EXPIRES_AT_KEY);
    }
    localStorage.setItem(AUTH_USERNAME_KEY, payload.username);
    setUsername(payload.username);
  }

  const outletContext = {
    isLoggedIn,
    username,
    onOpenLogin: () => setActiveModal("login"),
    onOpenSignup: () => setActiveModal("signup"),
  } satisfies AuthContext;

  if (isCheckingAuth) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-theme-app">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-theme-border-subtle border-t-green-600"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Header
        isLoggedIn={isLoggedIn}
        username={username}
        onOpenLogin={() => setActiveModal("login")}
        onOpenSignup={() => setActiveModal("signup")}
        onLogout={logout}
      />

      {isLoggedIn ? (
        <div className="flex flex-1 min-h-0 overflow-hidden">
          <Sidebar />
          <main className="flex-1 min-w-0 overflow-y-auto bg-theme-sidebar">
            <Outlet context={outletContext} />
          </main>
        </div>
      ) : (
        <div className="flex-1 min-h-0 overflow-y-auto bg-theme-sidebar">
          <Outlet context={outletContext} />
        </div>
      )}

      {activeModal && (
        <AuthModal
          mode={activeModal}
          onClose={() => setActiveModal(null)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}

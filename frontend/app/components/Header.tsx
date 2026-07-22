import { Button } from "./Button";

type HeaderProps = {
  isLoggedIn: boolean;
  username: string;
  onOpenLogin: () => void;
  onOpenSignup: () => void;
  onLogout: () => void;
};

export function Header({
  isLoggedIn,
  username,
  onOpenLogin,
  onOpenSignup,
  onLogout,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-colors">
      <div className="flex items-center justify-between px-6 py-5">
        <h1 className="text-lg font-bold text-gray-900 dark:text-slate-100">E-commerce</h1>

        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <p className="text-base font-medium text-gray-700 dark:text-slate-200">Hi, {username}</p>
            <Button variant="secondary" onClick={onLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={onOpenLogin}>
              Login
            </Button>
            <Button variant="primary" onClick={onOpenSignup}>
              Sign Up
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}

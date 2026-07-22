import { type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "green" | "white" | "dark" | "category" | "close" | "collapse" | "ghost" | "submit";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
  isActive?: boolean;
};

export function Button({
  variant = "primary",
  children,
  className = "",
  isActive = false,
  disabled = false,
  ...props
}: ButtonProps) {
  const baseStyles = "rounded-md font-medium transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60";
  
  const variantStyles: Record<ButtonVariant, string> = {
    primary: "bg-blue-600 px-4 py-2.5 text-sm text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500",
    secondary: "border border-gray-300 dark:border-slate-700 px-4 py-2.5 text-sm text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700",
    green: "bg-green-600 dark:bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-green-700 dark:hover:bg-emerald-500 disabled:bg-gray-300 dark:disabled:bg-slate-700",
    white: "bg-white dark:bg-slate-800 px-6 py-3 text-sm font-semibold text-blue-700 dark:text-blue-400 shadow-md hover:bg-blue-50 dark:hover:bg-slate-700 rounded-lg",
    dark: "bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 rounded-lg",
    category: "rounded-full px-4 py-1.5 text-sm font-medium",
    close: "px-2 py-1 text-sm text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700/60",
    collapse: "flex items-center border border-gray-200 dark:border-slate-700 py-2 text-sm text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg",
    ghost: "bg-white/15 px-4 py-3 text-sm font-medium backdrop-blur-sm hover:bg-white/25 rounded-xl",
    submit: "bg-blue-600 px-3 py-2 font-medium text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500",
  };

  const activeStyles = isActive
    ? "bg-green-600 dark:bg-emerald-600 text-white"
    : "border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700";

  const combinedClassName = `${baseStyles} ${variant === "category" ? `rounded-full px-4 py-1.5 text-sm font-medium ${activeStyles}` : variantStyles[variant]} ${className}`;

  return (
    <button
      disabled={disabled}
      className={combinedClassName}
      {...props}
    >
      {children}
    </button>
  );
}

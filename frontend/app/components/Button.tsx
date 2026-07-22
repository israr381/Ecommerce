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
    primary: "bg-blue-600 px-4 py-2.5 text-sm text-white hover:bg-theme-primary-hover",
    secondary: "border border-theme-input-border px-4 py-2.5 text-sm text-theme-text-secondary bg-theme-surface hover:bg-theme-surface-hover",
    green: "bg-theme-green-btn px-4 py-2.5 text-xs font-semibold text-white hover:bg-theme-green-btn-hover disabled:bg-theme-green-btn-disabled",
    white: "bg-theme-surface px-6 py-3 text-sm font-semibold text-theme-blue-btn-text shadow-md hover:bg-theme-white-btn-hover rounded-lg",
    dark: "bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 rounded-lg",
    category: "rounded-full px-4 py-1.5 text-sm font-medium",
    close: "px-2 py-1 text-sm text-theme-text-muted hover:bg-theme-surface-hover",
    collapse: "flex items-center border border-theme-border py-2 text-sm text-theme-text-secondary hover:bg-theme-surface-hover rounded-lg",
    ghost: "bg-white/15 px-4 py-3 text-sm font-medium backdrop-blur-sm hover:bg-white/25 rounded-xl",
    submit: "bg-blue-600 px-3 py-2 font-medium text-white hover:bg-theme-primary-hover",
  };

  const activeStyles = isActive
    ? "bg-theme-green-btn text-white"
    : "border border-theme-border bg-theme-surface text-theme-text-secondary hover:bg-theme-surface-hover";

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

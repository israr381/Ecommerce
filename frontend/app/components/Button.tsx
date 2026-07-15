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
    primary: "bg-blue-600 px-4 py-2.5 text-sm text-white hover:bg-blue-700",
    secondary: "border border-gray-300 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100",
    green: "bg-green-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-green-700 disabled:bg-gray-300",
    white: "bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-md hover:bg-blue-50 rounded-lg",
    dark: "bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 rounded-lg",
    category: "rounded-full px-4 py-1.5 text-sm font-medium",
    close: "px-2 py-1 text-sm text-gray-600 hover:bg-gray-100",
    collapse: "flex items-center border border-gray-200 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg",
    ghost: "bg-white/15 px-4 py-3 text-sm font-medium backdrop-blur-sm hover:bg-white/25 rounded-xl",
    submit: "bg-blue-600 px-3 py-2 font-medium text-white hover:bg-blue-700",
  };

  const activeStyles = isActive ? "bg-green-600 text-white" : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50";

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

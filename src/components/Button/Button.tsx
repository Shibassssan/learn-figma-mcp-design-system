import { forwardRef, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Button variant */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  /** Button size */
  size?: "sm" | "md" | "lg";
  /** Full width button */
  fullWidth?: boolean;
  /** Loading state */
  isLoading?: boolean;
  /** Left icon */
  leftIcon?: ReactNode;
  /** Right icon */
  rightIcon?: ReactNode;
  /** Children */
  children: ReactNode;
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      className = "",
      ...props
    },
    ref
  ) => {
    const baseStyles = [
      "inline-flex items-center justify-center gap-2",
      "font-medium transition-all duration-200",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
    ].join(" ");

    const variantStyles = {
      primary: [
        "bg-primary-600 text-white",
        "hover:bg-primary-700 active:bg-primary-800",
        "focus-visible:ring-primary-500",
      ].join(" "),
      secondary: [
        "bg-secondary-100 text-secondary-900",
        "hover:bg-secondary-200 active:bg-secondary-300",
        "focus-visible:ring-secondary-500",
      ].join(" "),
      outline: [
        "border-2 border-primary-600 text-primary-600",
        "hover:bg-primary-50 active:bg-primary-100",
        "focus-visible:ring-primary-500",
      ].join(" "),
      ghost: [
        "text-secondary-600",
        "hover:bg-secondary-100 active:bg-secondary-200",
        "focus-visible:ring-secondary-500",
      ].join(" "),
      destructive: [
        "bg-error text-white",
        "hover:bg-error-600 active:bg-error-700",
        "focus-visible:ring-error",
      ].join(" "),
    };

    const sizeStyles = {
      sm: "h-8 px-3 text-sm rounded-md",
      md: "h-10 px-4 text-base rounded-lg",
      lg: "h-12 px-6 text-lg rounded-xl",
    };

    const classes = [
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      fullWidth ? "w-full" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };

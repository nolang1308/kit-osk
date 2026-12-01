import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./PrimaryButton.scss";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  size?: "md" | "lg" | "xl";
  icon?: ReactNode;
  children: ReactNode;
}

function PrimaryButton({ variant = "primary", size = "md", icon, children, className, ...rest }: PrimaryButtonProps) {
  return (
    <button
      type="button"
      className={["primary-button", `primary-button--${variant}`, `primary-button--${size}`, className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {icon && <span className="primary-button__icon">{icon}</span>}
      <span className="primary-button__label">{children}</span>
    </button>
  );
}

export default PrimaryButton;

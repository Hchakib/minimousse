// src/components/atoms/Button.tsx
import React from "react";
import "./styles.css";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: React.ReactNode;
  variant?: ButtonVariant;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  children,
  variant = "primary",
  className = "",
  onClick,
  ...rest
}) => {
  const variantClass = `button--${variant}`;
  

  return (
    <button className={`button ${variantClass} ${className}`} {...rest} onClick={onClick}>
      {children ?? label}
    </button>
  );
};

export default Button;

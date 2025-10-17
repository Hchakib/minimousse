"use client";
import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
  asChild?: false; // compat surface (pas d’usage du Slot)
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none";
    const styles: Record<NonNullable<ButtonProps["variant"]>, string> = {
      default:
        "bg-sky-600 text-white hover:bg-sky-700 focus-visible:ring-sky-500 ring-offset-white",
      outline:
        "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 focus-visible:ring-slate-400 ring-offset-white",
      ghost:
        "bg-transparent text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300 ring-offset-white",
    };

    return (
      <button
        ref={ref}
        className={`${base} ${styles[variant]} ${className}`}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

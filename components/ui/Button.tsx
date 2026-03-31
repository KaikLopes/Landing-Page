"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import gsap from "gsap";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold transition-all duration-300 cursor-pointer";

    const variants = {
      primary:
        "bg-[var(--accent-gold)] text-[var(--bg-primary)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:-translate-y-0.5",
      secondary:
        "bg-transparent border border-[var(--accent-gold)] text-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-[var(--bg-primary)]",
      ghost:
        "bg-transparent text-[var(--text-secondary)] hover:text-[var(--accent-gold)] hover:-translate-y-0.5",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm rounded-full",
      md: "px-6 py-3 text-base rounded-full",
      lg: "px-8 py-4 text-lg rounded-full",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

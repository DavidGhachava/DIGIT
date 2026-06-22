import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-[var(--digit-accent)] text-white shadow-sm shadow-black/10 hover:bg-[var(--digit-accent-dark)]",
  secondary: "border border-[#d0d0c8] bg-white text-[#111111] hover:border-[#111111] hover:bg-[#f7f7f2]",
  ghost: "text-[#536075] hover:bg-[var(--digit-accent-soft)] hover:text-[#111827]",
  dark: "bg-[#101522] text-white hover:bg-[#1a2335]",
  warm: "bg-[#f5b84b] text-[#201500] hover:bg-[#eaa733]",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
};

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: keyof typeof variants;
  children: ReactNode;
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--digit-accent-soft)] disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function LinkButton({
  className,
  variant = "primary",
  href,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--digit-accent-soft)]",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

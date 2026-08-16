import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "focus-ring inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-[#6f79e0] shadow-[0_0_35px_-8px_var(--accent-soft)]",
  secondary: "glass-panel text-foreground hover:border-accent-2/50",
  ghost: "text-foreground-muted hover:text-foreground",
};

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  ...rest
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}

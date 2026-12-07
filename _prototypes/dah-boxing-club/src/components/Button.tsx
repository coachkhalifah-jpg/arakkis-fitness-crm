import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "wire";
  children: ReactNode;
};

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  ...rest
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold tracking-wide uppercase transition-colors disabled:opacity-50";

  const styles = {
    primary: "bg-orange text-bone hover:bg-orange-deep",
    secondary: "bg-ink text-bone hover:bg-ink/90",
    ghost: "border border-ink/25 bg-transparent text-ink hover:border-ink",
    wire: "border border-dashed border-ink/50 bg-white text-ink",
  }[variant];

  const cls = `${base} ${styles} ${className}`;

  if (href) {
    return (
      <a className={cls} href={href}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

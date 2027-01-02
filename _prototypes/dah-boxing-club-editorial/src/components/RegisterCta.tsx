import type { ResolvedCta } from "../config/launch";

type Props = {
  cta: ResolvedCta;
  className: string;
  softClassName?: string;
};

/**
 * Honest convert control: live absolute tip link when gated open; otherwise non-linking soft message.
 */
export function RegisterCta({ cta, className, softClassName }: Props) {
  if (cta.enabled && cta.href) {
    return (
      <a href={cta.href} className={className}>
        {cta.label}
      </a>
    );
  }

  return (
    <span
      role="status"
      aria-disabled="true"
      className={softClassName ?? `${className} cursor-default opacity-70`}
    >
      {cta.label}
    </span>
  );
}

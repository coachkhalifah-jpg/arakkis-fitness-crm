import { marketingPaths } from "../config/urls";

type Props = {
  title?: string;
  detail?: string;
};

export function NotFound({
  title = "Page not available",
  detail = "This marketing route is reserved for a future club page.",
}: Props) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 bg-ink px-6 text-center text-cream">
      <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,10vw,4rem)] font-normal uppercase leading-none tracking-[0.01em]">
        {title}
      </h1>
      <p className="max-w-[36ch] text-sm text-cream/70">{detail}</p>
      <a
        href={marketingPaths.clubsIndex}
        className="mt-2 inline-flex h-11 items-center bg-orange px-4 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink"
      >
        See boxing clubs
      </a>
    </main>
  );
}

import { useState } from "react";
import { Nav } from "./components/Nav";
import { PrototypeChrome } from "./components/PrototypeChrome";
import { allPrograms, fightWithin } from "./data/programs";
import { Challenge } from "./sections/Challenge";
import { Coach } from "./sections/Coach";
import { Culture } from "./sections/Culture";
import { Faq } from "./sections/Faq";
import { FinalCta } from "./sections/FinalCta";
import { Hero } from "./sections/Hero";
import { Program } from "./sections/Program";
import { Purpose } from "./sections/Purpose";
import { ResilienceWipe } from "./sections/ResilienceWipe";
import { Seasons } from "./sections/Seasons";
import { useLenis } from "./lib/useLenis";
import { useScrollTriggerRefresh } from "./lib/useScrollTriggerRefresh";

export default function App() {
  useLenis();
  const [variant, setVariant] = useState<"single" | "multi">("single");
  const programs = variant === "multi" ? [...allPrograms] : [fightWithin];
  // Multi stack changes height above Culture scrub triggers — remount + refresh.
  useScrollTriggerRefresh(`${variant}-${programs.length}`);

  return (
    <div className="min-h-svh bg-cream font-sans text-ink antialiased">
      <PrototypeChrome variant={variant} onVariant={setVariant} />
      <Nav />
      <main>
        <Hero />
        <Program programs={programs} />
        <Purpose key={`purpose-${variant}`} />
        <Culture key={`culture-${variant}`} />
        <Challenge key={`challenge-${variant}`} />
        <ResilienceWipe key={`resilience-${variant}`} />
        <Coach />
        <Seasons />
        <Faq />
        <FinalCta multi={variant === "multi"} />
      </main>
      <footer className="flex items-center justify-between bg-ink px-[var(--spacing-gutter)] py-6 text-[0.65rem] uppercase tracking-[0.14em] text-cream/45">
        <span>DAH Boxing Club</span>
        <span>Contact / Legal</span>
      </footer>
    </div>
  );
}

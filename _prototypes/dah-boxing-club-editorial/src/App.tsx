import { useState } from "react";
import { Nav } from "./components/Nav";
import { PrototypeChrome } from "./components/PrototypeChrome";
import { club } from "./data/club";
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
        <FinalCta programs={programs} />
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-3 bg-ink px-[var(--spacing-gutter)] py-6 text-[0.65rem] uppercase tracking-[0.14em] text-cream/45">
        <span>{club.name}</span>
        <span className="flex gap-4">
          <a href={club.contactHref} className="hover:text-cream">
            Contact
          </a>
          <a href={club.legalHref} className="hover:text-cream">
            Legal
          </a>
        </span>
      </footer>
    </div>
  );
}

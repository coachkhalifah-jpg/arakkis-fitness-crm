import { Nav } from "./components/Nav";
import { Begin } from "./sections/Begin";
import { Coach } from "./sections/Coach";
import { Commitment } from "./sections/Commitment";
import { Faq } from "./sections/Faq";
import { FinalCta } from "./sections/FinalCta";
import { Hero } from "./sections/Hero";
import { Program } from "./sections/Program";
import { Schedule } from "./sections/Schedule";
import { Season } from "./sections/Season";
import { WhatWeTrain } from "./sections/WhatWeTrain";

export default function App() {
  return (
    <div className="min-h-svh bg-cream font-sans text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Program />
        <WhatWeTrain />
        <Begin />
        <Coach />
        <Season />
        <Schedule />
        <Commitment />
        <Faq />
        <FinalCta />
      </main>
      <footer className="border-t border-line bg-cream px-[var(--spacing-gutter)] py-8 text-center text-[0.65rem] uppercase tracking-[0.14em] text-muted">
        DAH Boxing Club · Prototype · Powered by Arakkis infrastructure
      </footer>
    </div>
  );
}

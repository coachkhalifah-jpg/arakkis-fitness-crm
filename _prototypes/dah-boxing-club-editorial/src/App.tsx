import { Nav } from "./components/Nav";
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

export default function App() {
  useLenis();

  return (
    <div className="min-h-svh bg-cream font-sans text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Program />
        <Purpose />
        <Culture />
        <Challenge />
        <ResilienceWipe />
        <Coach />
        <Seasons />
        <Faq />
        <FinalCta />
      </main>
      <footer className="flex items-center justify-between bg-ink px-[var(--spacing-gutter)] py-6 text-[0.65rem] uppercase tracking-[0.14em] text-cream/45">
        <span>DAH Boxing Club</span>
        <span>Contact / Legal</span>
      </footer>
    </div>
  );
}

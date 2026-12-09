import { useMemo, useState } from "react";
import { PrototypeChrome } from "./components/PrototypeChrome";
import { fightWithin, openSparringDemo } from "./data/club";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { Programs } from "./sections/Programs";
import { Purpose, Culture, Challenge } from "./sections/Narrative";
import { Coach } from "./sections/Coach";
import { Seasons } from "./sections/Seasons";
import { SocialProof } from "./sections/SocialProof";
import { Faq } from "./sections/Faq";
import { FinalCta } from "./sections/FinalCta";
import { Footer } from "./sections/Footer";

export default function App() {
  const [mode, setMode] = useState<"wireframe" | "hifi">("hifi");
  const [variant, setVariant] = useState<"single" | "multi">("single");

  const programs = useMemo(
    () => (variant === "single" ? [fightWithin] : [fightWithin, openSparringDemo]),
    [variant],
  );

  const multi = variant === "multi";
  // Single-program: primary trial goes straight to register. Multi: land on programs.
  const trialHref = multi ? "#programs" : programs[0].registerHref;

  return (
    <div className={mode === "wireframe" ? "wireframe min-h-screen bg-white" : "min-h-screen"}>
      <div className="sticky top-0 z-[60]">
        <PrototypeChrome mode={mode} variant={variant} onMode={setMode} onVariant={setVariant} />
        <Nav mode={mode} trialHref={trialHref} />
      </div>
      <main>
        <Hero mode={mode} trialHref={trialHref} />
        <Programs mode={mode} programs={programs} variant={variant} />
        <Purpose mode={mode} />
        <Culture mode={mode} />
        <Challenge mode={mode} />
        <Coach mode={mode} />
        <Seasons mode={mode} />
        <SocialProof mode={mode} enabled={false} />
        <Faq mode={mode} />
        <FinalCta mode={mode} multi={multi} trialHref={trialHref} />
      </main>
      <Footer mode={mode} />
    </div>
  );
}

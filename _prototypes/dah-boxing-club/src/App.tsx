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

  return (
    <div className={mode === "wireframe" ? "wireframe min-h-screen bg-white" : "min-h-screen"}>
      <PrototypeChrome
        mode={mode}
        variant={variant}
        onMode={setMode}
        onVariant={setVariant}
      />
      <Nav mode={mode} />
      <main>
        <Hero mode={mode} />
        <Programs mode={mode} programs={programs} />
        <Purpose mode={mode} />
        <Culture mode={mode} />
        <Challenge mode={mode} />
        <Coach mode={mode} />
        <Seasons mode={mode} />
        <SocialProof mode={mode} enabled={false} />
        <Faq mode={mode} />
        <FinalCta mode={mode} multi={variant === "multi"} />
      </main>
      <Footer mode={mode} />
    </div>
  );
}

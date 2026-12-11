"use client";
import "./home.css";
import { useRef } from "react";
import Link from "next/link";

import Preloader, { isInitialLoad } from "@/components/Preloader/Preloader";
import DotMatrix from "@/components/DotMatrix/DotMatrix";
import Copy from "@/components/Copy/Copy";
import Approach from "@/components/Approach/Approach";
import ContinuousType from "@/components/ContinuousType/ContinuousType";
import { home } from "@/data/home";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Index() {
  const heroImgRef = useRef(null);
  const heroHeaderRef = useRef(null);
  const heroSectionRef = useRef(null);

  useGSAP(() => {
    if (!heroImgRef.current || !heroHeaderRef.current) return;

    gsap.set(heroImgRef.current, { y: 80, opacity: 0 });
    gsap.to(heroImgRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.85,
      ease: "power3.out",
      delay: isInitialLoad ? 5.75 : 0.85,
    });

    gsap.to(heroHeaderRef.current, {
      y: 120,
      ease: "none",
      scrollTrigger: {
        trigger: heroSectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  const [first, second] = home.intro.paragraphs;
  const [communityFirst, communitySecond] = home.community.paragraphs;

  return (
    <>
      <Preloader />

      <section className="hero" ref={heroSectionRef} id={home.hero.id}>
        <DotMatrix
          color="#5c5c5c"
          dotSize={2}
          spacing={5}
          opacity={0.85}
          delay={isInitialLoad ? 6 : 1.125}
        />
        <div className="container">
          <div className="hero-header" ref={heroHeaderRef}>
            <Copy animateOnScroll={false} delay={isInitialLoad ? 5.5 : 0.55}>
              <p className="hero-brand">{home.hero.brand}</p>
            </Copy>
            <Copy animateOnScroll={false} delay={isInitialLoad ? 5.65 : 0.7}>
              <h1>
                {home.hero.lines[0]}
                <br />
                {home.hero.lines[1]}
              </h1>
            </Copy>
            <Copy animateOnScroll={false} delay={isInitialLoad ? 5.85 : 0.9}>
              <p className="dense-copy hero-support">{home.hero.support}</p>
            </Copy>
          </div>
        </div>
        <div className="hero-img" ref={heroImgRef}>
          <img src="/coach-portrait.jpg" alt="" />
        </div>
        <div className="section-footer">
          <Copy
            type="flicker"
            delay={isInitialLoad ? 7.2 : 0.85}
            animateOnScroll={false}
          >
            <p>{home.hero.brand}</p>
          </Copy>
          <Copy
            type="flicker"
            delay={isInitialLoad ? 7.2 : 0.85}
            animateOnScroll={false}
          >
            <a href={home.hero.scrollTarget}>Scroll to begin</a>
          </Copy>
        </div>
      </section>

      <section
        id={home.intro.id}
        className="home-panel home-panel--night home-intro"
        aria-label="The coach"
      >
        <div className="container">
          <Copy type="flicker">
            <p className="home-stack__kicker">{home.intro.sectionLabel}</p>
          </Copy>

          <div className="home-intro__grid">
            <div className="home-intro__copy">
              <Copy>
                <h2 className="home-intro__name">{home.intro.nameLine}</h2>
              </Copy>
              <Copy>
                <p className="dense-copy">{first}</p>
              </Copy>
              {second ? (
                <Copy>
                  <p className="dense-copy dense-copy--mist">{second}</p>
                </Copy>
              ) : null}
            </div>
            <figure className="home-intro__media">
              <img
                src={home.intro.portraitSrc}
                alt={home.intro.portraitAlt}
                width={720}
                height={900}
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Frozen: section 02 mitt + scrolling marquee */}
      <Approach />
      <ContinuousType />

      <section
        id={home.community.id}
        className="home-panel home-panel--field"
        aria-label="The community"
      >
        <div className="container">
          <Copy type="flicker">
            <p className="home-stack__kicker">{home.community.sectionLabel}</p>
          </Copy>
          <Copy>
            <h2 className="home-community__display">
              {home.community.headlineLead}
              <br />
              <span>{home.community.headlineResolve}</span>
            </h2>
          </Copy>
          <div className="home-community__copy">
            <Copy>
              <p className="dense-copy">{communityFirst}</p>
            </Copy>
            {communitySecond ? (
              <Copy>
                <p className="dense-copy dense-copy--mist">{communitySecond}</p>
              </Copy>
            ) : null}
          </div>

          <aside
            id={home.organizations.id}
            className="home-orgs"
            aria-label="For organizations"
          >
            <Copy type="flicker">
              <p className="home-stack__kicker">{home.organizations.eyebrow}</p>
            </Copy>
            <Copy>
              <h3 className="home-orgs__headline">{home.organizations.headline}</h3>
            </Copy>
            {home.organizations.paragraphs.map((paragraph) => (
              <Copy key={paragraph}>
                <p className="dense-copy dense-copy--sm dense-copy--mist">
                  {paragraph}
                </p>
              </Copy>
            ))}
            <div className="btn home-orgs__cta">
              <Copy type="flicker">
                <a href={home.organizations.ctaHref}>
                  {home.organizations.ctaLabel}
                </a>
              </Copy>
            </div>
          </aside>
        </div>
      </section>

      <section
        id={home.close.id}
        className="home-panel home-panel--night home-close"
        aria-label="Explore our clubs"
      >
        <div className="container">
          <Copy type="flicker">
            <p className="home-stack__kicker">{home.close.sectionLabel}</p>
          </Copy>
          <div className="home-close__lines">
            {home.close.lines.map((line) => (
              <Copy key={line}>
                <p className="home-close__display">{line}</p>
              </Copy>
            ))}
          </div>
          <Copy>
            <p className="dense-copy">{home.close.commitment}</p>
          </Copy>
          <Copy>
            <p className="dense-copy dense-copy--mist">{home.close.invite}</p>
          </Copy>
          <div className="btn home-close__cta">
            <Copy type="flicker">
              <Link href={home.close.ctaHref}>{home.close.ctaLabel}</Link>
            </Copy>
          </div>
        </div>
      </section>
    </>
  );
}

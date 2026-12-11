"use client";
import "../home.css";
import Link from "next/link";
import Copy from "@/components/Copy/Copy";

export default function ClubsPage() {
  return (
    <section className="clubs-page">
      <div className="container">
        <Copy animateOnScroll={false} delay={0.2}>
          <p className="home-stack__kicker">Clubs</p>
        </Copy>
        <Copy animateOnScroll={false} delay={0.35}>
          <h1>Find a community to train with.</h1>
        </Copy>
        <Copy animateOnScroll={false} delay={0.5}>
          <p className="dense-copy dense-copy--sm">
            Club pages are coming next. DAH Boxing Club is the first active
            community — structured seasons, clear coaching, and a place to
            begin.
          </p>
        </Copy>
        <div className="btn">
          <Copy type="flicker" animateOnScroll={false} delay={0.65}>
            <Link href="/">Back home</Link>
          </Copy>
        </div>
      </div>
    </section>
  );
}

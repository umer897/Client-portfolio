"use client";
import { siteConfig, heroWords, stats } from "@/data/siteData";
import Antigravity from "./Antigravity";

export default function Hero() {
  const layer = () => (
    <div className="layer">
      <video className="vid" src={siteConfig.heroVideo} autoPlay muted loop playsInline preload="auto" />
    </div>
  );

  return (
    <header className="hero" id="top">
      <div className="cmp" id="cmp">
        {layer()}
      </div>
      <div style={{ position: "absolute", inset: 0, zIndex: 1, opacity: 0.6, pointerEvents: "none" }}>
        <Antigravity
          colors={["#ffd24a", "#f8f0e5", "#a5602a"]}
          count={300}
          magnetRadius={9}
          ringRadius={7}
          particleSize={0.6}
          autoAnimate={true}
        />
      </div>
      <div className="hshade" />
      <div className="wrap hin">
        <div className="eyebrow rv" style={{ "--d": "60ms" }}>Cinematic wedding film editing · UK &amp; US</div>
        <div className="mobile-hero-kicker">Wedding film editing</div>
        <h1>
          <span className="hero-title-desktop">
            {heroWords.map((w, i) => (
              <span key={i}>
                <span className="ln"><span className="hw" style={{ "--i": i }}>{Array.isArray(w) ? <i>{w[0]}</i> : w}</span></span>{" "}
              </span>
            ))}
          </span>
          <span className="hero-title-mobile">
            <span>Your wedding,</span>
            <span><i>held forever.</i></span>
          </span>
        </h1>
        <div className="row rv" style={{ "--d": "220ms" }}>
          <p className="lead">Every look, laugh and vow — shaped into a wedding film you’ll return to for years.</p>
          <div className="acts">
            <a className="btn fill" href="#films">
              View films
              <svg className="hero-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 2.5v11m-4.5-4.5L8 13.5l4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="btn" href="#enquire">Enquire</a>
          </div>
        </div>
        <div className="stats rv" style={{ "--d": "320ms" }}>
          {stats.map((s) => <div className="stat" key={s.label}><b>{s.number}</b><span>{s.label}</span></div>)}
        </div>
      </div>
      <div className="mobile-scroll-cue" aria-hidden="true" />
    </header>
  );
}

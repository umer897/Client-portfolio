"use client";
import { steps } from "@/data/siteData";

export default function Process() {
  return (
    <section id="process" className="light">
      <div className="wrap">
        <div className="eyebrow rv">The process</div>
        <h2 className="rv" style={{ "--d": "80ms" }}>From footage to film.</h2>
        <div
          className="process-journey rv"
          role="img"
          aria-label="Raw footage, shaped into a finished film"
        >
          <div className="process-journey__source">
            <span className="process-journey__label">Raw footage</span>
            <div className="process-journey__strip" aria-hidden="true">
              <span className="process-journey__clip" />
              <span className="process-journey__clip" />
              <span className="process-journey__clip" />
              <span className="process-journey__clip" />
              <span className="process-journey__scan" />
            </div>
          </div>
          <div className="process-journey__arrow" aria-hidden="true">
            <span />
          </div>
          <div className="process-journey__final">
            <span className="process-journey__label">Your finished film</span>
            <div className="process-journey__screen" aria-hidden="true">
              <span>your story, in motion</span>
            </div>
          </div>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step rv" key={s.title} style={{ "--d": `${i * 90}ms` }}>
              <div className="num">{String(i + 1).padStart(2, "0")}</div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

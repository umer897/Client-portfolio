"use client";
import { steps } from "@/data/siteData";

export default function Process() {
  return (
    <section id="process" className="light">
      <div className="wrap">
        <div className="eyebrow rv">The process</div>
        <h2 className="rv" style={{ "--d": "80ms" }}>From footage to film.</h2>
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

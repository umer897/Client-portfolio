"use client";

import { useEffect, useRef } from "react";
import { steps } from "@/data/siteData";
import { prefersReducedMotion } from "@/app/lib/motion";

const formatStepNum = (n) => String(n).padStart(2, "0");

export default function Process() {
  const boxRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!box || !track || !fill) return;

    const stepEls = Array.from(box.querySelectorAll(".step"));
    const numEls = stepEls.map((el) => el.querySelector(".num"));
    const active = stepEls.map(() => false);
    const rafIds = stepEls.map(() => 0);

    const revealAllStatic = () => {
      box.classList.remove("process-anim");
      stepEls.forEach((stepEl, i) => {
        stepEl.classList.add("on");
        if (numEls[i]) numEls[i].textContent = formatStepNum(i + 1);
      });
      fill.style.transform = "scaleX(1) scaleY(1)";
    };

    if (prefersReducedMotion()) {
      revealAllStatic();
      return;
    }

    let isMobile = false;
    let firstSpanOffset = 0;
    let spanLength = 1;
    let thresholds = stepEls.map((_, i) => i / Math.max(1, stepEls.length - 1));

    const cancelCount = (index) => {
      if (rafIds[index]) {
        window.cancelAnimationFrame(rafIds[index]);
        rafIds[index] = 0;
      }
    };

    const measureTrack = () => {
      const boxRect = box.getBoundingClientRect();
      isMobile = window.innerWidth <= 900;

      const centers = numEls.map((numEl) => {
        const r = numEl.getBoundingClientRect();
        return {
          x: r.left - boxRect.left + r.width / 2,
          y: r.top - boxRect.top + r.height / 2,
        };
      });

      if (centers.length < 2) return;

      const first = centers[0];
      const last = centers[centers.length - 1];

      if (isMobile) {
        const height = Math.max(1, last.y - first.y);
        firstSpanOffset = first.y;
        spanLength = height;

        track.style.left = `${first.x}px`;
        track.style.top = `${first.y}px`;
        track.style.width = "1.5px";
        track.style.height = `${height}px`;
        fill.style.transformOrigin = "center top";

        thresholds = centers.map((c) =>
          Math.min(1, Math.max(0, (c.y - first.y) / height))
        );
      } else {
        const width = Math.max(1, last.x - first.x);
        firstSpanOffset = first.x;
        spanLength = width;

        track.style.left = `${first.x}px`;
        track.style.top = `${first.y}px`;
        track.style.width = `${width}px`;
        track.style.height = "1.5px";
        fill.style.transformOrigin = "left center";

        thresholds = centers.map((c) =>
          Math.min(1, Math.max(0, (c.x - first.x) / width))
        );
      }
    };

    const countNumberIntoPlace = (index) => {
      const numEl = numEls[index];
      if (!numEl) return;
      cancelCount(index);
      const target = index + 1;
      const startTime = performance.now();
      const duration = 380;

      const stepCount = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(eased * target);
        numEl.textContent = formatStepNum(current);
        if (t < 1) {
          rafIds[index] = window.requestAnimationFrame(stepCount);
        } else {
          numEl.textContent = formatStepNum(target);
          rafIds[index] = 0;
        }
      };

      numEl.textContent = "00";
      rafIds[index] = window.requestAnimationFrame(stepCount);
    };

    const update = () => {
      const rect = box.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      let p;
      if (isMobile) {
        const startY = rect.top + firstSpanOffset;
        p = Math.min(1, Math.max(0, (vh * 0.76 - startY) / Math.max(120, spanLength)));
      } else {
        p = Math.min(1, Math.max(0, (vh * 0.8 - rect.top) / (vh * 0.42)));
      }

      if (isMobile) {
        fill.style.transform = `scaleY(${p})`;
      } else {
        fill.style.transform = `scaleX(${p})`;
      }

      stepEls.forEach((stepEl, i) => {
        const triggerAt = i === 0 ? 0.02 : thresholds[i] - 0.025;
        const shouldBeOn = p >= triggerAt && p > 0.015;

        if (shouldBeOn && !active[i]) {
          active[i] = true;
          stepEl.classList.add("on");
          countNumberIntoPlace(i);
        } else if (!shouldBeOn && active[i]) {
          active[i] = false;
          cancelCount(i);
          stepEl.classList.remove("on");
          if (numEls[i]) {
            numEls[i].textContent = formatStepNum(i + 1);
          }
        }
      });
    };

    const onResize = () => {
      measureTrack();
      update();
    };

    try {
      box.classList.add("process-anim");
      measureTrack();
      update();

      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      if (document.fonts?.ready) {
        document.fonts.ready.then(onResize);
      }
    } catch {
      revealAllStatic();
    }

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
      rafIds.forEach((id) => {
        if (id) window.cancelAnimationFrame(id);
      });
    };
  }, []);

  return (
    <section id="process" className="light">
      <div className="wrap">
        <div className="eyebrow">The process</div>
        <h2>From footage to film.</h2>
        <div className="steps" ref={boxRef}>
          <div className="steps-track" ref={trackRef} aria-hidden="true">
            <span className="steps-track-fill" ref={fillRef} />
          </div>
          {steps.map((s, i) => (
            <div className="step" key={s.title}>
              <div className="num">{formatStepNum(i + 1)}</div>
              <div className="step-body">
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

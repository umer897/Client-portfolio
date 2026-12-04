"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MOTION_CONFIG, prefersReducedMotion } from "@/app/lib/motion";

function splitHeadingIntoLines(heading) {
  if (!heading || heading.dataset.linesSplit === "true") return null;
  const text = heading.textContent?.trim();
  if (!text) return null;

  const originalHtml = heading.innerHTML;
  const words = text.split(/\s+/);
  if (words.length === 0) return null;

  if (!heading.getAttribute("aria-label")) {
    heading.setAttribute("aria-label", text);
  }

  heading.innerHTML = "";
  const wordSpans = words.map((word, index) => {
    const span = document.createElement("span");
    span.style.display = "inline-block";
    span.textContent = word;
    heading.appendChild(span);
    if (index < words.length - 1) {
      heading.appendChild(document.createTextNode(" "));
    }
    return span;
  });

  const lines = [];
  let currentLine = [];
  let currentTop = null;

  wordSpans.forEach((span) => {
    const top = Math.round(span.getBoundingClientRect().top);
    if (currentTop === null || Math.abs(top - currentTop) <= 4) {
      currentLine.push(span.textContent);
      if (currentTop === null) currentTop = top;
    } else {
      lines.push(currentLine.join(" "));
      currentLine = [span.textContent];
      currentTop = top;
    }
  });
  if (currentLine.length > 0) {
    lines.push(currentLine.join(" "));
  }

  heading.innerHTML = "";
  const lineInners = lines.map((lineText) => {
    const mask = document.createElement("span");
    mask.className = "gsap-line-mask";
    mask.setAttribute("aria-hidden", "true");

    const inner = document.createElement("span");
    inner.className = "gsap-line";
    inner.textContent = lineText;

    mask.appendChild(inner);
    heading.appendChild(mask);
    heading.appendChild(document.createTextNode(" "));
    return inner;
  });

  heading.dataset.linesSplit = "true";

  return {
    lines: lineInners,
    restore: () => {
      heading.innerHTML = originalHtml;
      delete heading.dataset.linesSplit;
    },
  };
}

function animateCounter(el, { duration, ease, trigger, padZero = false }) {
  const raw = el.textContent?.trim() || "";
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return;

  const target = parseInt(match[1], 10);
  const suffix = match[2] || "";
  const counter = { value: 0 };

  const config = {
    value: target,
    duration,
    ease,
    onUpdate: () => {
      const current = Math.round(counter.value);
      el.textContent =
        (padZero ? String(current).padStart(2, "0") : String(current)) + suffix;
    },
    onComplete: () => {
      el.textContent = raw;
    },
  };

  if (trigger) {
    config.scrollTrigger = {
      trigger,
      start: MOTION_CONFIG.scrollTrigger.start,
      once: true,
    };
  }

  gsap.to(counter, config);
}

export default function Effects() {
  useEffect(() => {
    const prog = document.getElementById("prog");
    const updateProgress = () => {
      if (!prog) return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      prog.style.width = `${(window.scrollY / maxScroll) * 100}%`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    if (prefersReducedMotion()) {
      return () => {
        window.removeEventListener("scroll", updateProgress);
      };
    }

    let lenis = null;
    let tick = null;
    let ctx = null;
    const restores = [];

    const getAnchorTop = (hash, target) => {
      const navEl = document.getElementById("nav");
      const navWrap = navEl?.querySelector(".wrap");
      const navHeight = Math.ceil(
        navWrap?.getBoundingClientRect().height ||
          navEl?.getBoundingClientRect().height ||
          88
      );
      const extraTop = hash === "#enquire" ? 24 : 1;
      return (
        target.getBoundingClientRect().top +
        window.scrollY -
        navHeight -
        extraTop
      );
    };

    const onAnchorClick = (event) => {
      const link = event.target?.closest?.('a[href^="#"]');
      if (!link || !lenis) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = hash === "#top" ? 0 : document.querySelector(hash);
      if (target === null) return;
      event.preventDefault();
      lenis.scrollTo(hash === "#top" ? 0 : getAnchorTop(hash, target), {
        duration: MOTION_CONFIG.durations.slow,
      });
    };

    const onFilmsFilter = () => {
      const cards = document.querySelectorAll("#films .card");
      cards.forEach((card) => {
        if (card.style.display !== "none") {
          gsap.set(card, { opacity: 1, y: 0, clearProps: "transform,opacity" });
          const thumb = card.querySelector(".thumb");
          const img = card.querySelector(".thumb > img");
          if (thumb) {
            gsap.set(thumb, { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" });
          }
          if (img) {
            gsap.set(img, { scale: 1, clearProps: "transform" });
          }
        }
      });
      ScrollTrigger.refresh();
    };

    try {
      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis(MOTION_CONFIG.lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      document.addEventListener("click", onAnchorClick);
      window.addEventListener("lv:films-filter", onFilmsFilter);

      const isDesktop = window.innerWidth >= 768;

      ctx = gsap.context(() => {
        const { durations, ease, stagger, scrollTrigger } = MOTION_CONFIG;

        // 1. Soft page fade-in
        gsap.from(".page-shell", {
          opacity: 0,
          duration: durations.pageFade,
          ease: ease.softOutGsap,
          clearProps: "opacity",
        });

        // 2. Hero entrance & stat digit count-up
        const heroItems = gsap.utils.toArray(
          "#top .eyebrow, #top .lead, #top .acts, #top .stats"
        );
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 22,
            opacity: 0,
            duration: durations.base,
            ease: ease.outGsap,
            stagger: stagger.base,
            delay: 0.25,
            clearProps: "transform,opacity",
          });
        }

        document.querySelectorAll("#top .stat b").forEach((statEl) => {
          animateCounter(statEl, {
            duration: durations.slow,
            ease: ease.softOutGsap,
          });
        });

        // 3. Marquees entrance & gentle horizontal scroll parallax
        const mqSection = document.querySelector(".mq-section");
        if (mqSection) {
          gsap.from(mqSection, {
            y: 18,
            opacity: 0,
            duration: durations.base,
            ease: ease.softOutGsap,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: mqSection,
              start: scrollTrigger.start,
              once: true,
            },
          });

          if (isDesktop) {
            const mqRows = mqSection.querySelectorAll(".mq");
            if (mqRows[0]) {
              gsap.to(mqRows[0], {
                x: -24,
                ease: "none",
                scrollTrigger: {
                  trigger: mqSection,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              });
            }
            if (mqRows[1]) {
              gsap.to(mqRows[1], {
                x: 24,
                ease: "none",
                scrollTrigger: {
                  trigger: mqSection,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              });
            }
          }
        }

        // 4. Masked line-by-line heading reveals across sections
        const headings = document.querySelectorAll(
          "#films h2, #services h2, #process h2, #words h2, #enquire h2, .footer-signoff-copy p"
        );
        headings.forEach((heading) => {
          const split = splitHeadingIntoLines(heading);
          if (!split) return;
          restores.push(split.restore);

          gsap.from(split.lines, {
            yPercent: 108,
            opacity: 0,
            duration: durations.medium,
            ease: ease.outGsap,
            stagger: stagger.tight,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: heading,
              start: scrollTrigger.start,
              once: true,
            },
          });
        });

        // 5. Films gallery: filters, staggered cards, clip-path image reveal + zoom-out, gentle parallax
        const filmsFilters = document.querySelector("#films .filters");
        if (filmsFilters) {
          gsap.from(filmsFilters, {
            y: 16,
            opacity: 0,
            duration: durations.fast,
            ease: ease.outGsap,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: filmsFilters,
              start: scrollTrigger.start,
              once: true,
            },
          });
        }

        const filmCards = gsap.utils.toArray("#films .card");
        if (filmCards.length > 0) {
          gsap.from(filmCards, {
            y: 26,
            opacity: 0,
            duration: durations.base,
            ease: ease.outGsap,
            stagger: stagger.tight,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#films .grid",
              start: "top 84%",
              once: true,
            },
          });

          filmCards.forEach((card) => {
            const thumb = card.querySelector(".thumb");
            const img = card.querySelector(".thumb > img");
            if (thumb) {
              gsap.from(thumb, {
                clipPath: "inset(8% 0% 8% 0%)",
                duration: durations.slow,
                ease: ease.outGsap,
                clearProps: "clipPath",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
                },
              });
            }
            if (img) {
              gsap.fromTo(
                img,
                { scale: 1.1 },
                {
                  scale: 1,
                  duration: durations.slow,
                  ease: ease.outGsap,
                  clearProps: "transform",
                  scrollTrigger: {
                    trigger: card,
                    start: "top 88%",
                    once: true,
                  },
                }
              );
            }
          });

          if (isDesktop) {
            gsap.to("#films .grid", {
              y: -16,
              ease: "none",
              scrollTrigger: {
                trigger: "#films",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            });
          }
        }

        // 6. Services: eyebrow/intro + staggered rows
        const serviceLead = gsap.utils.toArray(
          "#services .eyebrow, #services .section-heading > p"
        );
        if (serviceLead.length > 0) {
          gsap.from(serviceLead, {
            y: 18,
            opacity: 0,
            duration: durations.fast,
            ease: ease.outGsap,
            stagger: stagger.tight,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#services",
              start: scrollTrigger.start,
              once: true,
            },
          });
        }

        const serviceRows = gsap.utils.toArray("#services .srow");
        if (serviceRows.length > 0) {
          gsap.from(serviceRows, {
            y: 20,
            opacity: 0,
            duration: durations.base,
            ease: ease.outGsap,
            stagger: stagger.base,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: serviceRows[0],
              start: scrollTrigger.start,
              once: true,
            },
          });
        }

        // 7. Process: eyebrow reveal (line + step activation handled in Process.js)
        const processEyebrow = document.querySelector("#process .eyebrow");
        if (processEyebrow) {
          gsap.from(processEyebrow, {
            y: 16,
            opacity: 0,
            duration: durations.fast,
            ease: ease.outGsap,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: processEyebrow,
              start: scrollTrigger.start,
              once: true,
            },
          });
        }

        // 8. Testimonials: eyebrow + staggered cards
        const wordsEyebrow = document.querySelector("#words .eyebrow");
        if (wordsEyebrow) {
          gsap.from(wordsEyebrow, {
            y: 16,
            opacity: 0,
            duration: durations.fast,
            ease: ease.outGsap,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: wordsEyebrow,
              start: scrollTrigger.start,
              once: true,
            },
          });
        }

        const quotes = gsap.utils.toArray("#words .q");
        if (quotes.length > 0) {
          gsap.from(quotes, {
            y: 24,
            opacity: 0,
            duration: durations.base,
            ease: ease.outGsap,
            stagger: stagger.base,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#words .quotes",
              start: scrollTrigger.start,
              once: true,
            },
          });
        }

        // 9. Enquire: intro copy + form fields one-by-one
        const enquireCopy = gsap.utils.toArray("#enquire .eyebrow, #enquire > div > p");
        if (enquireCopy.length > 0) {
          gsap.from(enquireCopy, {
            y: 18,
            opacity: 0,
            duration: durations.fast,
            ease: ease.outGsap,
            stagger: stagger.tight,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#enquire",
              start: scrollTrigger.start,
              once: true,
            },
          });
        }

        const formItems = gsap.utils.toArray("#enquire form > *");
        if (formItems.length > 0) {
          gsap.from(formItems, {
            y: 16,
            opacity: 0,
            duration: durations.fast,
            ease: ease.outGsap,
            stagger: stagger.tight,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#enquire form",
              start: "top 88%",
              once: true,
            },
          });
        }

        // 10. Footer: signoff CTA, main columns, bottom bar
        const footerTop = gsap.utils.toArray(
          ".footer-signoff-copy .footer-label, .site-footer .footer-cta"
        );
        if (footerTop.length > 0) {
          gsap.from(footerTop, {
            y: 16,
            opacity: 0,
            duration: durations.fast,
            ease: ease.outGsap,
            stagger: stagger.tight,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".footer-signoff",
              start: "top 90%",
              once: true,
            },
          });
        }

        const footerCols = gsap.utils.toArray(
          ".footer-main > *, .footer-bottom"
        );
        if (footerCols.length > 0) {
          gsap.from(footerCols, {
            y: 18,
            opacity: 0,
            duration: durations.fast,
            ease: ease.outGsap,
            stagger: stagger.base,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".footer-main",
              start: "top 92%",
              once: true,
            },
          });
        }
      });

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }
    } catch {
      // Fallback: ensure no element stays hidden if animation initialization fails
      document.querySelectorAll(".rv").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    }

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("lv:films-filter", onFilmsFilter);
      document.removeEventListener("click", onAnchorClick);
      restores.forEach((restore) => restore());
      if (ctx) ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <>
      <div id="pre" aria-hidden="true"><span>Lumière Vows</span><i /></div>
      <div id="prog" />
    </>
  );
}

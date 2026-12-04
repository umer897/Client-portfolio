"use client";
import { useEffect, useState } from "react";
import { films } from "@/data/siteData";
import { usePlayer } from "./Player";

const bgOf = (f) => `radial-gradient(120% 120% at 20% 10%,${f.from},${f.to} 70%)`;

export default function Films() {
  const [filter, setFilter] = useState("all");
  const { open } = usePlayer();

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("lv:films-filter"));
  }, [filter]);

  const playFilm = (film) => open({
    title: film.title,
    video: film.video,
    youtubeId: film.youtubeId,
    poster: film.poster || film.image,
    image: film.image,
    bg: film.image ? undefined : bgOf(film),
    note: "4K wedding film preview",
  });

  return (
    <section className="light films-section" id="films">
      <div className="wrap">
        <div className="head rv">
          <div>
            <h2>Recent edits</h2>
          </div>
          <div className="filters">
            {["all", "uk", "us"].map((f) => (
              <button
                key={f}
                type="button"
                className={filter === f ? "on" : ""}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f === "all" ? "All films" : f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className={`grid ${filter === "all" ? "grid-all" : "grid-filtered"}`}>
          {films.map((f, i) => (
            <article
              key={f.id}
              className={`card rv${i === 0 ? " card-featured" : ""}`}
              style={{ "--d": `${i * 70}ms`, display: filter === "all" || filter === f.region ? undefined : "none" }}
              role="button"
              tabIndex={filter === "all" || filter === f.region ? 0 : -1}
              aria-label={`Play ${f.title}`}
              onClick={() => playFilm(f)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  playFilm(f);
                }
              }}
            >
              <div className="thumb" style={f.image || f.poster ? undefined : { background: bgOf(f) }}>
                {f.image ? <img src={f.image} alt="" /> : f.poster ? <img src={f.poster} alt="" /> : (
                  <div className="ap">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth=".8"><circle cx="12" cy="12" r="9" /><path d="M12 3l3 6M21 12l-6 0M12 21l-3-6M3 12l6 0M5.6 5.6l5.2 3M18.4 5.6l-3 5.2M18.4 18.4l-5.2-3M5.6 18.4l3-5.2" /></svg>
                    <span>Film still</span>
                  </div>
                )}
                <span className="watch" aria-hidden="true">
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7-4.5-7-4.5Z" /></svg>
                </span>
                <i className="shade" />
              </div>
              <h3>{f.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/siteData";

export default function Navbar() {
  const nav = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const el = nav.current;
    if (!el) return;

    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      el.classList.toggle("solid", currentY > 40);

      if (isOpen || currentY <= 120) {
        setIsHidden(false);
      } else if (currentY > lastY + 6) {
        setIsHidden(true);
      } else if (currentY < lastY - 6) {
        setIsHidden(false);
      }

      lastY = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);
  const navClassName = [
    isOpen ? "open" : "",
    isHidden && !isOpen ? "nav-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav id="nav" ref={nav} className={navClassName || undefined}>
      <div className="wrap">
        <a className="logo" href="#top" onClick={closeMenu}><i />{siteConfig.name}</a>
        <ul id="primary-nav">
          <li><a href="#films" onClick={closeMenu}>Films</a></li>
          <li><a href="#services" onClick={closeMenu}>Services</a></li>
          <li><a href="#process" onClick={closeMenu}>Process</a></li>
          <li><a href="#words" onClick={closeMenu}>Kind words</a></li>
          <li className="mobile-book-link"><a href="#enquire" onClick={closeMenu}>Book an edit</a></li>
        </ul>
        <a className="btn gold nav-book" href="#enquire" onClick={closeMenu}>Book an edit</a>
        <button
          id="mb"
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="primary-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          <i /><i />
        </button>
      </div>
    </nav>
  );
}

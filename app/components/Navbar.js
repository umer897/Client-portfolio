"use client";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/siteData";

export default function Navbar() {
  const nav = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const el = nav.current;
    const onS = () => el.classList.toggle("solid", scrollY > 40);
    onS();
    addEventListener("scroll", onS, { passive: true });
    return () => removeEventListener("scroll", onS);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav id="nav" ref={nav} className={isOpen ? "open" : undefined}>
      <div className="wrap">
        <a className="logo" href="#top"><i />{siteConfig.name}</a>
        <ul id="primary-nav">
          <li><a href="#films" onClick={closeMenu}>Films</a></li>
          <li><a href="#services" onClick={closeMenu}>Services</a></li>
          <li><a href="#process" onClick={closeMenu}>Process</a></li>
          <li><a href="#words" onClick={closeMenu}>Kind words</a></li>
          <li className="mobile-book-link"><a href="#enquire" onClick={closeMenu}>Book an edit</a></li>
        </ul>
        <a className="btn gold nav-book" href="#enquire">Book an edit</a>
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

"use client";

import { useEffect, useState } from "react";
import LangToggle from "./LangToggle";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`} id="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="wordmark">
          <span className="nico" aria-hidden="true"></span>
          Nicolita
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="#story">
            <span className="jp">物語</span>
            <span className="en">Story</span>
          </a>
          <a href="#flavors">
            <span className="jp">今週のフレーバー</span>
            <span className="en">Flavors</span>
          </a>
          <a href="#visit">
            <span className="jp">訪れる</span>
            <span className="en">Visit</span>
          </a>
          <a href="#press">
            <span className="jp">プレス</span>
            <span className="en">Press</span>
          </a>
        </nav>
        <div className="nav-right">
          <LangToggle />
        </div>
      </div>
    </header>
  );
}

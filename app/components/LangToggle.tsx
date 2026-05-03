"use client";

import { useCallback, useEffect, useState } from "react";

type Lang = "jp" | "en";

export default function LangToggle() {
  const [lang, setLangState] = useState<Lang>("jp");

  // Sync from whatever the pre-paint script set on <html>.
  useEffect(() => {
    const current = document.documentElement.getAttribute("data-lang");
    if (current === "jp" || current === "en") setLangState(current);
  }, []);

  const setLang = useCallback((l: Lang) => {
    document.documentElement.setAttribute("data-lang", l);
    document.documentElement.setAttribute("lang", l === "jp" ? "ja" : "en");
    try {
      localStorage.setItem("nicolita-lang", l);
    } catch {}
    setLangState(l);
  }, []);

  return (
    <div className="lang" role="group" aria-label="Language">
      <button
        type="button"
        aria-pressed={lang === "jp"}
        onClick={() => setLang("jp")}
      >
        JP
      </button>
      <button
        type="button"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        EN
      </button>
    </div>
  );
}

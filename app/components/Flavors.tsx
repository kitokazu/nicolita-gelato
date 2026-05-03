"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Flavor = {
  no: string;
  photoClass: string;
  ariaLabel: string;
  catJp: string;
  catEn: string;
  titleJp: string;
  titleEn: string;
  bodyJp: string;
  bodyEn: string;
  farmJp: React.ReactNode;
  farmEn: React.ReactNode;
};

const FLAVORS: Flavor[] = [
  {
    no: "No. 01",
    photoClass: "f1",
    ariaLabel: "Strawberry sorbet",
    catJp: "フルーツ",
    catEn: "Fruit / Sorbet",
    titleJp: "採れたていちご",
    titleEn: "Just-picked strawberry",
    bodyJp:
      "仲町台の農園の完熟苺をそのままソルベに。砂糖と苺だけ、余計なものは何も。",
    bodyEn:
      "Fully-ripe strawberries from a farm in Nakamachidai, turned straight into sorbet. Sugar and fruit, nothing else.",
    farmJp: (
      <>
        <strong>農家</strong>　仲町台 / 苺農園
      </>
    ),
    farmEn: (
      <>
        <strong>Farm</strong> &nbsp; Nakamachidai · strawberry grower
      </>
    ),
  },
  {
    no: "No. 02",
    photoClass: "f2",
    ariaLabel: "Shōnan Gold rare cheese",
    catJp: "柑橘 × チーズ",
    catEn: "Citrus × Cheese",
    titleJp: "湘南ゴールドの和仕立てレアチーズ",
    titleEn: "Shōnan Gold rare-cheese",
    bodyJp:
      "店舗のすぐそばの果樹園で採れた湘南ゴールドを、和の出汁感のあるレアチーズと合わせて。",
    bodyEn:
      "Shōnan Gold citrus from the orchard around the corner, paired with a Japanese-leaning rare-cheese base.",
    farmJp: (
      <>
        <strong>農家</strong>　近所の柑橘農園
      </>
    ),
    farmEn: (
      <>
        <strong>Farm</strong> &nbsp; Local citrus orchard, walking distance
      </>
    ),
  },
  {
    no: "No. 03",
    photoClass: "f3",
    ariaLabel: "Komatsuna and cheese, savory",
    catJp: "食事系",
    catEn: "Savory · Shokuji-kei",
    titleJp: "コマチー",
    titleEn: "Komachī — komatsuna & cheese",
    bodyJp:
      "小松菜とチーズ。胡椒や七味を振って、ひと皿のなかで味の変化を楽しんでください。",
    bodyEn:
      "Komatsuna greens and cheese. Try a sprinkle of black pepper or shichimi mid-cup — the flavor shifts as you go.",
    farmJp: (
      <>
        <strong>農家</strong>　都筑区 / 葉物農家
      </>
    ),
    farmEn: (
      <>
        <strong>Farm</strong> &nbsp; Tsuzuki ward · leafy-greens grower
      </>
    ),
  },
  {
    no: "No. 04",
    photoClass: "f4",
    ariaLabel: "Winter corn gelato",
    catJp: "季節限定",
    catEn: "Seasonal",
    titleJp: "秋冬のとうもろこし",
    titleEn: "Late-season sweet corn",
    bodyJp:
      "糖度の上がった秋冬のとうもろこしを、ミルクベースに。香ばしく焼いた粒をひと匙のせて。",
    bodyEn:
      "Cold-weather corn at its sweetest, folded into a milk base. Finished with a spoonful of charred kernels.",
    farmJp: (
      <>
        <strong>農家</strong>　都筑区 / とうもろこし農家
      </>
    ),
    farmEn: (
      <>
        <strong>Farm</strong> &nbsp; Tsuzuki ward · corn grower
      </>
    ),
  },
  {
    no: "No. 05",
    photoClass: "f5",
    ariaLabel: "Satoimo and miso caramel",
    catJp: "根菜 × 味噌",
    catEn: "Root × Miso",
    titleJp: "里芋・味噌キャラメル",
    titleEn: "Satoimo & miso caramel",
    bodyJp:
      "蒸かした里芋のなめらかさと、味噌キャラメルの塩気。和の食卓のような一杯。",
    bodyEn:
      "Steamed satoimo, smooth and earthy, swirled with a salty miso caramel. A whole Japanese meal in one cup.",
    farmJp: (
      <>
        <strong>農家</strong>　港北ニュータウン / 根菜農家
      </>
    ),
    farmEn: (
      <>
        <strong>Farm</strong> &nbsp; Kōhoku New Town · root-vegetable grower
      </>
    ),
  },
  {
    no: "No. 06",
    photoClass: "f6",
    ariaLabel: "Acacia honey milk",
    catJp: "定番",
    catEn: "House staple",
    titleJp: "アカシアハニーミルク",
    titleEn: "Acacia honey milk",
    bodyJp:
      "国産アカシア蜂蜜と、毎朝届く牛乳だけで仕立てる、店のいちばん静かな定番。",
    bodyEn:
      "Domestic acacia honey and milk delivered each morning — the quietest, most constant flavor on the menu.",
    farmJp: (
      <>
        <strong>素材</strong>　国産アカシア蜂蜜 / 神奈川の牛乳
      </>
    ),
    farmEn: (
      <>
        <strong>Sourced</strong> &nbsp; Japanese acacia honey · Kanagawa milk
      </>
    ),
  },
];

function getPerView(): number {
  if (typeof window === "undefined") return 3;
  const w = window.innerWidth;
  if (w <= 560) return 1;
  if (w <= 880) return 2;
  return 3;
}

export default function Flavors() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [perView, setPerView] = useState<number>(3);
  const [active, setActive] = useState(0);

  const total = FLAVORS.length;
  const pages = Math.max(1, total - perView + 1);

  const stepSize = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const card = track.querySelector<HTMLElement>(".flavor");
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    return card.getBoundingClientRect().width + gap;
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) return;
      const step = stepSize();
      track.scrollTo({ left: step * i, behavior: "smooth" });
    },
    [stepSize]
  );

  // Recalculate perView on resize.
  useEffect(() => {
    const onResize = () => setPerView(getPerView());
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Track scroll → update active index.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const step = stepSize();
        if (step <= 0) return;
        setActive(Math.round(track.scrollLeft / step));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [stepSize]);

  const clampedActive = Math.min(active, pages - 1);
  const currentLabel = useMemo(
    () => String(clampedActive + 1).padStart(2, "0"),
    [clampedActive]
  );
  const totalLabel = useMemo(() => String(total).padStart(2, "0"), [total]);

  return (
    <section id="flavors" className="flavors-section">
      <div className="wrap">
        <header className="sec-head reveal">
          <div>
            <div className="num">
              01 — <span className="jp">今週</span>
              <span className="en">This week</span>
            </div>
            <h2 className="h1">
              <span className="jp">今週のフレーバー</span>
              <span className="en">On the menu this week</span>
            </h2>
          </div>
          <p>
            <span className="jp">
              毎週ぜんぶ入れ替わります。畑の都合と相談しながら、その週いちばん良いものを三種ほど。
            </span>
            <span className="en">
              The menu rotates completely each week. We work with what the farms
              have, and serve a handful of flavors at their peak.
            </span>
          </p>
        </header>

        <div className="carousel">
          <div
            ref={trackRef}
            className="carousel-track"
            tabIndex={0}
            aria-label="Flavors carousel"
          >
            {FLAVORS.map((f) => (
              <article key={f.no} className="flavor">
                <div
                  className={`flavor-photo ${f.photoClass}`}
                  role="img"
                  aria-label={f.ariaLabel}
                ></div>
                <div className="flavor-meta">
                  <span className="flavor-no">{f.no}</span>
                  <span className="flavor-cat">
                    <span className="jp">{f.catJp}</span>
                    <span className="en">{f.catEn}</span>
                  </span>
                </div>
                <h3>
                  <span className="jp">{f.titleJp}</span>
                  <span className="en">{f.titleEn}</span>
                </h3>
                <p>
                  <span className="jp">{f.bodyJp}</span>
                  <span className="en">{f.bodyEn}</span>
                </p>
                <div className="farm">
                  <span className="jp">{f.farmJp}</span>
                  <span className="en">{f.farmEn}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="carousel-controls">
            <div
              className="carousel-dots"
              role="tablist"
              aria-label="Flavor pages"
            >
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to flavor ${i + 1}`}
                  aria-current={i === clampedActive ? "true" : "false"}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <div className="carousel-count">
              <span>{currentLabel}</span>{" "}
              <span style={{ opacity: 0.5 }}>/</span> <span>{totalLabel}</span>
            </div>
            <div className="carousel-arrows">
              <button
                type="button"
                aria-label="Previous flavors"
                disabled={clampedActive <= 0}
                onClick={() => goTo(Math.max(0, clampedActive - 1))}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next flavors"
                disabled={clampedActive >= pages - 1}
                onClick={() => goTo(Math.min(pages - 1, clampedActive + 1))}
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="flavors-note">
          <div>
            <span className="jp">
              毎週入れ替わります。最新は Instagram で。
            </span>
            <span className="en">
              Flavors rotate weekly — Instagram has what&apos;s on now.
            </span>
          </div>
          <a
            href="https://www.instagram.com/nicolita_gelato/"
            target="_blank"
            rel="noopener"
          >
            @nicolita_gelato →
          </a>
        </div>
      </div>
    </section>
  );
}

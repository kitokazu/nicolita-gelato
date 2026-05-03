export default function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <div className="eyebrow hero-eyebrow">
            <span className="jp">横浜・港北 — Est. 2025</span>
            <span className="en">Yokohama · Kōhoku — Est. 2025</span>
          </div>

          <h1 className="hero-name">Nicolita</h1>

          <p className="hero-sub">
            <span className="jp">
              横浜・港北の畑から、その週だけの一皿。地産地消と規格外野菜から生まれる、毎週入れ替わるジェラート。
            </span>
            <span className="en">
              Yokohama farm-to-cone gelato, one week at a time. A rotating menu
              built from neighborhood farms and the produce that doesn&apos;t
              make it to the shelf.
            </span>
          </p>

          <div className="hero-meta">
            <span>
              <span className="jp">金・土・日</span>
              <span className="en">Fri – Sun</span>
            </span>
            <span>12:00 – 17:00</span>
            <span>
              <span className="jp">センター北駅 徒歩6分</span>
              <span className="en">6 min from Center-Kita stn.</span>
            </span>
          </div>

          <div className="hero-ctas">
            <a
              className="btn btn-primary"
              href="https://www.instagram.com/nicolita_gelato/"
              target="_blank"
              rel="noopener"
            >
              <span className="jp">今日のインスタグラム</span>
              <span className="en">Today on Instagram</span>
              <span className="arr">→</span>
            </a>
            <a className="btn btn-ghost" href="#flavors">
              <span className="jp">今週のフレーバー</span>
              <span className="en">This week&apos;s flavors</span>
            </a>
          </div>
        </div>

        <div className="hero-media">
          <div
            className="hero-image"
            role="img"
            aria-label="A two-flavor cup of Nicolita gelato on the counter"
          />
        </div>
      </div>
    </section>
  );
}

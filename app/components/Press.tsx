export default function Press() {
  return (
    <section id="press">
      <div className="wrap">
        <header className="sec-head reveal">
          <div>
            <div className="num">
              05 — <span className="jp">プレス & 取り組み</span>
              <span className="en">Press &amp; partnerships</span>
            </div>
            <h2 className="h1">
              <span className="jp">畑とつくる、もうすこし。</span>
              <span className="en">A little more, with the farms.</span>
            </h2>
          </div>
          <p>
            <span className="jp">
              取材、卸・出店、そして規格外野菜の行き先をお探しの農家さん。お気軽にご連絡ください。
            </span>
            <span className="en">
              For press, wholesale and events, and for farmers looking for a
              home for off-spec produce — please get in touch.
            </span>
          </p>
        </header>

        <div className="press-grid">
          <div className="press-col reveal">
            <h3>
              <span className="jp">プレス</span>
              <span className="en">Press</span>
            </h3>
            <p>
              <span className="jp">
                最新の取材記事は STRAIGHT PRESS
                にて。プレスキット(高解像度写真・店主プロフィール・概要)はご請求いただけます。
              </span>
              <span className="en">
                Most recent feature: STRAIGHT PRESS. Press kit — high-resolution
                photography, owner bio, fact sheet — available on request.
              </span>
            </p>
            <a href="https://straightpress.jp/" target="_blank" rel="noopener">
              <span className="jp">STRAIGHT PRESS の記事を読む →</span>
              <span className="en">Read on STRAIGHT PRESS →</span>
            </a>
          </div>
          <div className="press-col reveal">
            <h3>
              <span className="jp">卸・出店</span>
              <span className="en">Wholesale &amp; events</span>
            </h3>
            <p>
              <span className="jp">
                カフェ・ホテル・イベントへの卸や出店のご相談を承っています。容量・本数はご相談に応じて。
              </span>
              <span className="en">
                Cafés, hotels, and events: we can talk about wholesale and
                pop-ups. Volume and format flexible.
              </span>
            </p>
            <a href="#contact">
              <span className="jp">問い合わせる →</span>
              <span className="en">Get in touch →</span>
            </a>
          </div>
          <div className="press-col reveal">
            <h3>
              <span className="jp">農家のみなさまへ</span>
              <span className="en">For farms</span>
            </h3>
            <p>
              <span className="jp">
                規格外野菜・果物の引き取り先をお探しの農家さん、ぜひご連絡ください。横浜・神奈川県内優先で伺います。
              </span>
              <span className="en">
                If you have off-spec produce that&apos;s looking for a home,
                we&apos;d love to hear from you. Yokohama and Kanagawa first,
                but write either way.
              </span>
            </p>
            <a href="#contact">
              <span className="jp">畑からのご連絡 →</span>
              <span className="en">From the farm →</span>
            </a>
          </div>
        </div>

        <div className="press-cta" id="contact">
          <span className="eyebrow">
            <span className="jp">直接のご連絡</span>
            <span className="en">Direct contact</span>
          </span>
          <a href="mailto:hello@nicolita.jp">hello@nicolita.jp</a>
        </div>
      </div>
    </section>
  );
}

export default function Story() {
  return (
    <section id="story">
      <div className="wrap">
        <div className="story-grid">
          <div className="story-text reveal">
            <div className="eyebrow">
              <span className="jp">物語 — 02</span>
              <span className="en">The Story — 02</span>
            </div>
            <h2 className="h1" style={{ marginTop: 14 }}>
              <span className="jp">
                平日はIT、
                <br />
                週末はジェラート。
              </span>
              <span className="en">
                Weekdays in IT.
                <br />
                Weekends, gelato.
              </span>
            </h2>

            <div className="jp block">
              <p>
                港北ニュータウンで子どもを育て、長く暮らしてきました。平日は今もIT
                の仕事。金・土・日の三日間だけ、この小さな店を開けています。
              </p>
              <p>
                はじめて一年。<strong>およそ150種類のフレーバー</strong>
                を作ってきました。仲町台や中川の畑でその週に採れたもの、ご縁のある農家さんから届いた
                <strong>規格外の野菜や果物</strong>
                を、捨てずに、仕立て直す。だから二度と同じ週はありません。
              </p>
              <p>
                派手なことはしていません。畑と季節と、近所の方々のあいだに、ちょうどよく座っていられたら。それで充分だと思っています。
              </p>
              <p className="story-sign">— 店主</p>
            </div>

            <div className="en block">
              <p>
                I raised my family here in Kōhoku New Town, and I still live
                around the corner. My weekday work is in IT. The shop opens
                three days a week — Friday, Saturday, Sunday — and that&apos;s
                it.
              </p>
              <p>
                In our first year we made{" "}
                <strong>about 150 different flavors</strong>. The menu follows
                what&apos;s actually in the fields that week in Nakamachidai and
                Nakagawa, and a fair amount of <strong>off-spec produce</strong>{" "}
                from farmers nearby — fruit and vegetables that wouldn&apos;t
                otherwise reach the shelf. That&apos;s why no two weeks are the
                same.
              </p>
              <p>
                It isn&apos;t a grand project. It&apos;s a small shop trying to
                sit comfortably between the farms, the seasons, and the
                neighborhood. That&apos;s enough.
              </p>
              <p className="story-sign">— The owner</p>
            </div>
          </div>

          <div className="story-media reveal">
            <div
              className="story-photo"
              role="img"
              aria-label="Fresh-fruit gelato — strawberry sorbet"
            ></div>
            <aside className="cert-card" aria-label="Certifications">
              <span className="eyebrow">
                <span className="jp">認定</span>
                <span className="en">Recognized as</span>
              </span>
              <div className="item">
                <span className="jp">
                  <strong>横浜市はまふぅどコンシェルジュ</strong>
                  　— 地元食材の伝え手
                </span>
                <span className="en">
                  <strong>Yokohama Hamafūdo Concierge</strong> — certified
                  local-food advocate
                </span>
              </div>
              <div className="item">
                <span className="jp">
                  <strong>横浜地産地消サポート店</strong>　— 市公認の地産地消店
                </span>
                <span className="en">
                  <strong>Yokohama Chisan-Chishō Support Shop</strong> —
                  city-recognized locally-sourced shop
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

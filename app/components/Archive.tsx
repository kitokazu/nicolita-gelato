import { Fragment } from "react";

type Tag = { jp: string; en: string; modifier?: "season" | "savory" | "signature" };

const TAGS: Tag[] = [
  { jp: "小松菜", en: "Komatsuna greens", modifier: "signature" },
  { jp: "湘南ゴールド", en: "Shōnan Gold citrus" },
  { jp: "採れたて苺", en: "Just-picked strawberry" },
  { jp: "とうもろこし(秋冬)", en: "Winter corn", modifier: "season" },
  { jp: "里芋・味噌キャラメル", en: "Satoimo & miso caramel", modifier: "savory" },
  { jp: "青豆 + プレミアムハニーミルク", en: "Green pea & honey milk" },
  { jp: "焼きバナナショコラ", en: "Roasted banana chocolat" },
  { jp: "塩キャラメル", en: "Salted caramel", modifier: "signature" },
  { jp: "ビーツフロマージュ", en: "Beet fromage", modifier: "savory" },
  { jp: "デコポン", en: "Dekopon", modifier: "season" },
  { jp: "アカシアハニーミルク", en: "Acacia honey milk" },
  { jp: "黒ごま", en: "Black sesame" },
  { jp: "ほうじ茶", en: "Hōjicha" },
  { jp: "ティラミス", en: "Tiramisù" },
  { jp: "モンブラン", en: "Mont-Blanc" },
];

// Original markup splits each tag into a JP element and an EN element.
const tagClass = (t: Tag, lang: "jp" | "en") =>
  `tag${t.modifier ? ` ${t.modifier}` : ""} ${lang}`;

export default function Archive() {
  return (
    <section className="archive" id="archive">
      <div className="wrap">
        <div className="archive-grid">
          <div className="reveal">
            <div className="num">
              03 — <span className="jp">記録</span>
              <span className="en">An archive</span>
            </div>
            <h2 className="h1" style={{ marginTop: 14 }}>
              <span className="jp">
                一年で、
                <br />
                およそ150。
              </span>
              <span className="en">
                About 150 flavors.
                <br />
                One year in.
              </span>
            </h2>
            <p style={{ marginTop: 22 }}>
              <span className="jp">
                2025年3月の開店から、3月28日で丸一年。これまでに作ってきたフレーバーは、ほぼぜんぶ違うもの。あの週の畑の記録として、すこしずつ書きとめています。
              </span>
              <span className="en">
                From the day we opened in March 2025 to our first anniversary
                on March 28, 2026, almost no flavor has appeared twice. Each
                entry below is a small record of one week in the fields.
              </span>
            </p>
            <div className="archive-stat">
              <span className="big">
                150
                <span style={{ fontSize: "0.5em", color: "rgba(250,246,239,.5)" }}>
                  +
                </span>
              </span>
              <span className="lab">
                <span className="jp">一年目に作ったフレーバー</span>
                <span className="en">flavors served in our first year</span>
              </span>
            </div>
          </div>

          <div className="reveal">
            <div className="eyebrow" style={{ marginBottom: 16 }}>
              <span className="jp">これまでのフレーバー(一部)</span>
              <span className="en">A partial archive</span>
            </div>
            <div className="tag-cloud" aria-label="Past flavors">
              {TAGS.map((t, i) => (
                <Fragment key={`tag-${i}`}>
                  <span className={tagClass(t, "jp")}>{t.jp}</span>
                  <span className={tagClass(t, "en")}>{t.en}</span>
                </Fragment>
              ))}
            </div>
            <div className="archive-foot">
              <span>
                <span className="jp">記録は順次公開予定</span>
                <span className="en">Full archive coming soon</span>
              </span>
              <span>
                <span className="jp">3月28日 — 一周年</span>
                <span className="en">28 March — Anniversary</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

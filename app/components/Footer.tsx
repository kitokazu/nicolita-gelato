import LangToggle from "./LangToggle";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div>
            <div className="foot-mark">
              <span className="nico" aria-hidden="true"></span>
              Nicolita
            </div>
            <p className="foot-tag">
              <span className="jp">
                横浜・港北の畑から、その週だけの一皿。
                <br />
                ジェラテリア・ニコリータ。
              </span>
              <span className="en">
                Yokohama farm-to-cone gelato, one week at a time.
                <br />
                Gelateria Nicolita.
              </span>
            </p>
          </div>
          <div className="foot-col">
            <h4>
              <span className="jp">場所</span>
              <span className="en">Find us</span>
            </h4>
            <p>
              <span className="jp">
                〒224-0001
                <br />
                横浜市都筑区中川7-2-3 102
                <br />
                センター北駅 徒歩6分
              </span>
              <span className="en">
                7-2-3-102 Nakagawa,
                <br />
                Tsuzuki-ku, Yokohama 224-0001
                <br />
                6 min from Center-Kita stn.
              </span>
            </p>
          </div>
          <div className="foot-col">
            <h4>
              <span className="jp">営業 / 連絡</span>
              <span className="en">Hours / Contact</span>
            </h4>
            <p>
              <span className="jp">
                金・土・日　12:00 – 17:00
                <br />
                月〜木 定休
              </span>
              <span className="en">
                Fri · Sat · Sun &nbsp; 12 – 17
                <br />
                Closed Mon – Thu
              </span>
            </p>
            <p style={{ marginTop: 10 }}>
              <a href="tel:+81455117359">045-511-7359</a>
              <br />
              <a
                href="https://www.instagram.com/nicolita_gelato/"
                target="_blank"
                rel="noopener"
              >
                @nicolita_gelato
              </a>
            </p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>
            © 2026 Gelateria Nicolita.&nbsp;&nbsp;
            <span className="jp">All rights reserved.</span>
            <span className="en">All rights reserved.</span>
          </span>
          <LangToggle />
        </div>
      </div>
    </footer>
  );
}

export default function DogAside() {
  return (
    <aside className="dog" aria-label="Dog-friendly note">
      <div className="wrap dog-inner">
        <div
          className="dog-photo reveal"
          role="img"
          aria-label="Inside the shop, dog-friendly"
        ></div>
        <div className="dog-text reveal">
          <span className="eyebrow">
            <span className="jp">わんちゃんと</span>
            <span className="en">Dogs welcome</span>
          </span>
          <h2 className="h2">
            <span className="jp">
              抱っこ、もしくはカートで。
              <br />
              おひとり様、一頭まで。
            </span>
            <span className="en">
              In your arms, or in a stroller. One per person.
            </span>
          </h2>
          <p>
            <span className="jp">
              店内は5席の小さな空間です。夏には犬用のフレーバーもご用意します。
            </span>
            <span className="en">
              It&apos;s a small room — five seats. In summer we make a few
              flavors just for the dogs.
            </span>
          </p>
        </div>
      </div>
    </aside>
  );
}

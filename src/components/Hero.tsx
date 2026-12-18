import Image from "next/image";
import type { JoinusT } from "./i18n";
import { IconCheck } from "./icons";
import client from "./assets/client.jpg";
import today from "./assets/today.jpg";
import voice from "./assets/voice2.jpg";

const FACTS = ["worldwide", "shortIntro", "free", "anyCountry"] as const;

// Rendered widths of the side and centre phones at each breakpoint (see .ph in joinus.css).
// The centre phone is the largest paint, so it loads eagerly at high priority (React also
// preloads it); the side phones stay lazy, which still loads them at first layout since
// they are in view, without competing with it for bandwidth.
const SIDE_SIZES = "(max-width: 600px) 32vw, (max-width: 900px) 30vw, 225px";
const CENTER_SIZES = "(max-width: 600px) 42vw, (max-width: 900px) 36vw, 275px";

export function Hero({ t }: { t: JoinusT }) {
  return (
    <section className="hero" id="top">
      <div className="wrap hg">
        <div className="reveal">
          <div className="pill">
            <i />
            {t("hero.pill")}
          </div>
          <h1>{t("hero.title")}</h1>
          <p className="lead">{t("hero.lead")}</p>
          <div className="cta">
            <a className="btn" href="#reply">
              {t("cta.join")}
            </a>
            <a className="btn ghost" href="#screens">
              {t("cta.seeApp")}
            </a>
          </div>
          <div className="facts">
            {FACTS.map((key) => (
              <span key={key}>
                <IconCheck />
                {t(`hero.facts.${key}`)}
              </span>
            ))}
          </div>
        </div>
        <div className="fan" role="group" aria-label={t("hero.fanLabel")}>
          <div className="ph a">
            <Image src={client} alt={t("hero.phones.left")} sizes={SIDE_SIZES} />
          </div>
          <div className="ph b">
            <Image
              src={today}
              alt={t("hero.phones.center")}
              sizes={CENTER_SIZES}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="ph c">
            <Image src={voice} alt={t("hero.phones.right")} sizes={SIDE_SIZES} />
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import type { JoinusT } from "./i18n";
import { IconFamily } from "./icons";
import { ScreensRail } from "./ScreensRail";
import booking from "./assets/req.jpg";
import client from "./assets/client.jpg";
import studio from "./assets/studio.jpg";
import today from "./assets/today.jpg";
import twin from "./assets/twin.jpg";
import voice from "./assets/voice2.jpg";

/** The six app screens, in the design's order. `ai` picks the purple "AI feature" tag. */
const SCREENS = [
  { key: "today", image: today, ai: false },
  { key: "client", image: client, ai: true },
  { key: "voice", image: voice, ai: true },
  { key: "twin", image: twin, ai: true },
  { key: "studio", image: studio, ai: false },
  { key: "booking", image: booking, ai: false },
] as const;

/** «Flymind Expert изнутри»: the screens carousel and the family note. */
export function Screens({ t }: { t: JoinusT }) {
  return (
    <section className="band" id="screens">
      <div className="wrap">
        <ScreensRail
          heading={
            <div className="reveal">
              <h2>{t("screens.title")}</h2>
              <p className="lead sub">{t("screens.lead")}</p>
            </div>
          }
          prevLabel={t("screens.prev")}
          nextLabel={t("screens.next")}
          railLabel={t("screens.railLabel")}
        >
          {SCREENS.map(({ key, image, ai }) => (
            <figure key={key} className="sc">
              {/* alt="": the heading below names the screen; repeating it reads twice. */}
              <div className="ph">
                <Image src={image} alt="" sizes="270px" />
              </div>
              <h3>{t(`screens.items.${key}.title`)}</h3>
              <p>{t(`screens.items.${key}.text`)}</p>
              <span className={ai ? "tag ai" : "tag"}>
                {ai ? t("screens.tagAi") : t("screens.tagWork")}
              </span>
            </figure>
          ))}
        </ScreensRail>
        <div className="fam reveal">
          <div className="ic">
            <IconFamily />
          </div>
          <div>
            <h3>{t("screens.familyTitle")}</h3>
            <p className="muted">{t("screens.familyText")}</p>
          </div>
        </div>
        <p className="small scr-note">{t("screens.note")}</p>
      </div>
    </section>
  );
}

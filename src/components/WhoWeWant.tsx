import type { JoinusT } from "./i18n";

const TILES = ["aba", "speech", "psych", "centers"] as const;

/** «Кого мы ждём»: the four kinds of specialists. */
export function WhoWeWant({ t }: { t: JoinusT }) {
  return (
    <section className="band scr">
      <div className="wrap">
        <h2 className="reveal">{t("who.title")}</h2>
        <p className="lead sub reveal">{t("who.lead")}</p>
        <div className="who five">
          {TILES.map((key) => (
            <div key={key} className="tile reveal">
              <h3>{t(`who.tiles.${key}.title`)}</h3>
              <p>{t(`who.tiles.${key}.text`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { JoinusT } from "./i18n";
import { IconChat, IconFamily, IconTeam } from "./icons";

/** «Что такое Flymind»: three tiles. The FlyAI tile is purple, the rest green. */
export function About({ t }: { t: JoinusT }) {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="reveal">{t("about.title")}</h2>
        <p className="lead sub reveal">{t("about.lead")}</p>
        <div className="who">
          <div className="tile reveal">
            <div className="ic">
              <IconFamily />
            </div>
            <h3>{t("about.tiles.parents.title")}</h3>
            <p>{t("about.tiles.parents.text")}</p>
          </div>
          <div className="tile reveal">
            <div className="ic ai">
              <IconChat />
            </div>
            <h3>{t("about.tiles.chat.title")}</h3>
            <p>{t("about.tiles.chat.text")}</p>
          </div>
          <div className="tile reveal">
            <div className="ic">
              <IconTeam />
            </div>
            <h3>{t("about.tiles.expert.title")}</h3>
            <p>{t("about.tiles.expert.text")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

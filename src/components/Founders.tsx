import type { JoinusT } from "./i18n";
import { IconCheck } from "./icons";

const GIVE = ["profile", "crm", "early", "terms"] as const;
const ASK = ["families", "feedback", "care"] as const;

/** «Эксперты-основатели»: what founders get, and what matters to the team. */
export function Founders({ t }: { t: JoinusT }) {
  return (
    <section className="band scr">
      <div className="wrap">
        <h2 className="reveal">{t("founders.title")}</h2>
        <p className="lead sub reveal">{t("founders.lead")}</p>
        <div className="deal">
          <div className="give reveal">
            <h3>{t("founders.give.title")}</h3>
            <ul>
              {GIVE.map((key) => (
                <li key={key}>
                  <IconCheck size={22} />
                  <span>{t(`founders.give.items.${key}`)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="ask reveal">
            <h3>{t("founders.ask.title")}</h3>
            <ul>
              {ASK.map((key) => (
                <li key={key}>
                  <IconCheck size={22} />
                  <span>{t(`founders.ask.items.${key}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

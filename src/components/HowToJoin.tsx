import type { JoinusT } from "./i18n";

const STEPS = ["intro", "profile", "families", "together"] as const;

/** «Как присоединиться»: four steps. */
export function HowToJoin({ t }: { t: JoinusT }) {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="reveal">{t("join.title")}</h2>
        <div className="steps">
          {STEPS.map((key) => (
            <div key={key} className="st reveal">
              <div className="when">{t(`join.steps.${key}.when`)}</div>
              <h3>{t(`join.steps.${key}.title`)}</h3>
              <p>{t(`join.steps.${key}.text`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

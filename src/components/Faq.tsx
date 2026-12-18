import type { JoinusT } from "./i18n";

const QUESTIONS = [
  "price",
  "ownClients",
  "howMany",
  "notAba",
  "haveCrm",
  "data",
  "otherCountry",
] as const;

/** «Частые вопросы»: native <details>, so it works without JavaScript. */
export function Faq({ t }: { t: JoinusT }) {
  return (
    <section className="band scr">
      <div className="wrap">
        <h2 className="reveal">{t("faq.title")}</h2>
        <div className="faq">
          {QUESTIONS.map((key) => (
            <details key={key}>
              <summary>{t(`faq.items.${key}.q`)}</summary>
              <p>{t(`faq.items.${key}.a`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

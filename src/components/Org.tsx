import type { JoinusT } from "./i18n";
import { OrgTabs } from "./OrgTabs";
import branches from "./assets/org-locs.jpg";
import calendar from "./assets/org-cal.jpg";
import clients from "./assets/org-kids.jpg";

const TABS = [
  { key: "calendar", image: calendar },
  { key: "clients", image: clients },
  { key: "branches", image: branches },
] as const;

const TITLE_ID = "joinus-org-title";

/** «Flymind для организаций»: the web workspace, one screenshot per tab. */
export function Org({ t }: { t: JoinusT }) {
  return (
    <section className="band scr" id="org">
      <div className="wrap">
        <span className="org-pill reveal">{t("org.pill")}</span>
        <h2 className="reveal" id={TITLE_ID}>
          {t("org.title")}
        </h2>
        <p className="lead sub reveal">{t("org.lead")}</p>
        <div className="org reveal">
          <OrgTabs
            labelledBy={TITLE_ID}
            tabs={TABS.map(({ key, image }) => ({
              label: t(`org.tabs.${key}.label`),
              caption: t(`org.tabs.${key}.caption`),
              alt: t(`org.tabs.${key}.alt`),
              image,
            }))}
          />
        </div>
        <p className="small org-note reveal">{t("org.note")}</p>
      </div>
    </section>
  );
}

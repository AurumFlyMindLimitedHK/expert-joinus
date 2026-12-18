import type { JoinusT } from "./i18n";
import { IconTelegram, IconWhatsapp } from "./icons";
import { telegramUrl, whatsappUrl } from "./links";

/** «Чтобы присоединиться, напишите нам» (#reply): every CTA on the page scrolls here. */
export function Reply({ t }: { t: JoinusT }) {
  const message = t("reply.message");
  return (
    <section className="band" id="reply">
      <div className="wrap">
        <div className="end reveal">
          <div>
            <h2>{t("reply.title")}</h2>
            <p className="lead">{t("reply.lead")}</p>
          </div>
          <div className="copy">
            <p>{t("reply.readyText", { message })}</p>
            <div className="ctas">
              <a className="btn tg" href={telegramUrl(message)} target="_blank" rel="noopener">
                <IconTelegram />
                {t("reply.telegram")}
              </a>
              <a className="btn wa" href={whatsappUrl(message)} target="_blank" rel="noopener">
                <IconWhatsapp />
                {t("reply.whatsapp")}
              </a>
            </div>
            <p className="or">{t("reply.or")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

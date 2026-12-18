import Image from "next/image";
import type { JoinusT } from "./i18n";
import chat0 from "./assets/chat0.jpg";
import chat1 from "./assets/chat1.jpg";
import chat2 from "./assets/chat2.jpg";
import chat3 from "./assets/chat3.jpg";

/** Frames of the FlyAI chat demo; joinus.css plays them as a loop (no JavaScript). */
const CHAT_FRAMES = [chat0, chat1, chat2, chat3];
const STEPS = ["parent", "flyai", "match", "you"] as const;

/** «Почему нам нужны специалисты»: the FlyAI chat demo and the four steps to a request. */
export function WhyUs({ t }: { t: JoinusT }) {
  return (
    <section className="band flush">
      <div className="wrap">
        <h2 className="reveal">{t("why.title")}</h2>
        <p className="lead sub reveal">{t("why.lead")}</p>
        <div className="why">
          <div className="cha reveal">
            <div className="cha-ph" role="img" aria-label={t("why.chatLabel")}>
              {CHAT_FRAMES.map((frame, i) => (
                <Image key={i} src={frame} alt="" fill sizes="(max-width: 385px) 78vw, 300px" />
              ))}
            </div>
            <div className="ch-note">{t("why.chatNote")}</div>
          </div>
          <div className="steps two">
            {STEPS.map((key) => (
              <div key={key} className="st reveal">
                <div className={key === "flyai" ? "when ai" : "when"}>
                  {t(`why.steps.${key}.who`)}
                </div>
                <h3>{t(`why.steps.${key}.title`)}</h3>
                <p>{t(`why.steps.${key}.text`)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import type { JoinusT } from "./i18n";
import mark from "./assets/mark.svg";

export function Header({ t }: { t: JoinusT }) {
  return (
    <header>
      <div className="wrap hd">
        <a className="brand" href="#top">
          <Image src={mark} alt="" width={34} height={34} />
          {t("brand.name")} <b>{t("brand.product")}</b>
        </a>
        <a className="btn s" href="#reply">
          {t("cta.join")}
        </a>
      </div>
    </header>
  );
}

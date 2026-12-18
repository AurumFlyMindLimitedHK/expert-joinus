import type { JoinusT } from "./i18n";

export function Footer({ t }: { t: JoinusT }) {
  return (
    <footer>
      <div className="wrap">{t("footer.text")}</div>
    </footer>
  );
}

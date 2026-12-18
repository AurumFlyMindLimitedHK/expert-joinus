import type { Locale } from "@/lib/config";
import { About } from "./About";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Founders } from "./Founders";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { HowToJoin } from "./HowToJoin";
import { joinusTranslator } from "./i18n";
import { Org } from "./Org";
import { Reply } from "./Reply";
import { Reveal } from "./Reveal";
import { Screens } from "./Screens";
import { WhoWeWant } from "./WhoWeWant";
import { WhyUs } from "./WhyUs";

/**
 * The join-us page (design-reference/), sections top to bottom as in the design.
 * Everything is a server component except the carousel, the org tabs and the reveal observer.
 */
export function JoinusPage({ locale }: { locale: Locale }) {
  const t = joinusTranslator(locale);
  return (
    <>
      <Header t={t} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <WhyUs t={t} />
        <WhoWeWant t={t} />
        <Screens t={t} />
        <Org t={t} />
        <Founders t={t} />
        <HowToJoin t={t} />
        <Faq t={t} />
        <Reply t={t} />
      </main>
      <Footer t={t} />
      <Reveal />
    </>
  );
}

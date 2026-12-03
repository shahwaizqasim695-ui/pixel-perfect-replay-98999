import landscape from "@/assets/frontier-landscape.jpg.asset.json";
import { site } from "@/content/site";
import { BookMockup } from "./BookMockup";
import { GoldButton, GoldDivider, Reveal } from "./primitives";

export function BookCTA() {
  return (
    <section className="grain relative isolate overflow-hidden py-28 lg:py-40" aria-labelledby="cta-title">
      <img src={landscape.url} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-bottom saturate-[0.6]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-l from-background via-background/85 to-background/40" />
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-6 lg:grid-cols-[1fr_1.3fr] lg:px-12">
        <Reveal className="mx-auto w-[60%] max-w-[320px] lg:w-full"><BookMockup /></Reveal>
        <Reveal delay={0.15}>
          <h2 id="cta-title" className="font-display text-4xl leading-tight text-ivory sm:text-6xl">Some Journeys Change More Than Lives. <span className="text-gold">They Change History.</span></h2>
          <GoldDivider className="mt-8" />
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">Discover the remarkable story of the immigrant pioneers whose courage, determination, and perseverance helped shape the American West.</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            {site.purchaseUrl ? (
              <GoldButton href={site.purchaseUrl}>Get the Book</GoldButton>
            ) : (
              <>
                <GoldButton href="#contact">Get the Book</GoldButton>
                <span className="font-serif text-lg italic text-gold">Coming soon — contact us to be notified.</span>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

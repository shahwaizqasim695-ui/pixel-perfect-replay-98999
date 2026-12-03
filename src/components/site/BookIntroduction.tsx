import { site } from "@/content/site";
import { Eyebrow, GoldDivider, Reveal } from "./primitives";

export function BookIntroduction() {
  return (
    <section id="book" className="relative bg-background py-28 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:col-span-7">
          <Eyebrow>The Untold Story</Eyebrow>
          <h2 className="mt-6 font-serif text-4xl leading-tight text-ivory sm:text-6xl">
            History Remembers the Railroad.<br /><em className="text-gold">What About the Men Who Built It?</em>
          </h2>
          <GoldDivider className="mt-10" />
          <div className="mt-10 grid gap-8 text-[17px] leading-relaxed text-muted-foreground md:grid-cols-2">
            <p>
              <span className="float-left mr-3 font-display text-6xl leading-none text-gold">A</span>
              group of young farmers from coastal Guangdong set out in search of “Gold Mountain,” venturing into the land known as the Wild West. Working side by side with Irish immigrants, they built the transcontinental railroad across the ancient and desolate lands of the West.
            </p>
            <p>
              They faced not only an unfamiliar land, but ridicule, contempt and discrimination. The western section was the most difficult and dangerous stretch of the entire line — and eighty percent of the laborers who built it were young Chinese workers, relying on bare hands, ingenuity and endurance.
            </p>
          </div>
          <blockquote className="mt-14 border-l border-gold pl-8 font-serif text-2xl italic leading-snug text-ivory/90 sm:text-3xl">
            “From initial rejection and contempt to eventual acceptance and respect — they remained resilient in the face of countless hardships.”
          </blockquote>
        </Reveal>
        <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9 lg:pt-24">
          <aside className="border border-border bg-card/60 p-8 sm:p-10" aria-label="Book information">
            <p className="font-display text-sm tracking-[0.3em] text-gold uppercase">The Book</p>
            <dl className="mt-8 divide-y divide-border">
              {site.bookInfo.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{k}</dt>
                  <dd className="text-right font-serif text-xl text-ivory">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

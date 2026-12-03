import { journey } from "@/content/site";
import landscape from "@/assets/frontier-landscape.jpg.asset.json";
import cover from "@/assets/book-front.jpg.asset.json";
import { Eyebrow, Reveal } from "./primitives";
import { cn } from "@/lib/utils";

// Each chapter of the journey shows a different crop of the same cinematic artwork.
const crops = ["object-[20%_60%]", "object-[60%_20%]", "object-[50%_85%]", "object-[85%_75%]"];

export function HistoricalJourney() {
  return (
    <section id="journey" className="grain relative overflow-hidden bg-navy py-28 lg:py-40">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
        <defs><pattern id="map" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M0 40h80M40 0v80" stroke="currentColor" strokeWidth="0.5" className="text-gold" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#map)" />
      </svg>
      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <Reveal className="max-w-3xl">
          <Eyebrow>The Story</Eyebrow>
          <h2 className="mt-6 font-display text-4xl leading-tight text-ivory sm:text-6xl">From the East<br />to the <span className="text-gold">Wild West</span></h2>
        </Reveal>
        <ol className="relative mt-24 space-y-24 lg:space-y-36">
          <span className="absolute top-0 bottom-0 left-[1.1rem] w-px border-l border-dashed border-gold/40 lg:left-1/2" aria-hidden="true" />
          {journey.map((j, i) => {
            const src = i === 2 ? cover.url : landscape.url;
            return (
              <li key={j.n} className="relative grid items-center gap-10 pl-12 lg:grid-cols-2 lg:gap-24 lg:pl-0">
                <span className="absolute top-2 left-0 flex size-9 items-center justify-center border border-gold bg-navy font-display text-xs text-gold lg:left-1/2 lg:-translate-x-1/2" aria-hidden="true">{j.n}</span>
                <Reveal className={cn(i % 2 && "lg:order-2")}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={src} alt="" loading="lazy" className={cn("h-full w-full object-cover saturate-[0.6] transition-transform duration-[2s] hover:scale-105", crops[i])} />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" />
                    <span className="absolute bottom-4 left-5 font-display text-xs tracking-[0.3em] text-ivory/80 uppercase">{j.year}</span>
                  </div>
                </Reveal>
                <Reveal delay={0.15} className={cn(i % 2 ? "lg:order-1 lg:text-right" : "")}>
                  <p className="font-display text-7xl text-gold/25 lg:text-8xl">{j.n}</p>
                  <h3 className="-mt-6 font-display text-3xl text-ivory sm:text-4xl">{j.place}</h3>
                  <p className={cn("mt-5 max-w-md text-lg leading-relaxed text-muted-foreground", i % 2 && "lg:ml-auto")}>{j.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

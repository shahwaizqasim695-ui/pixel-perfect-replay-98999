import { characters } from "@/content/site";
import c0 from "@/assets/character-0.jpg.asset.json";
import c1 from "@/assets/character-1.jpg.asset.json";
import c2 from "@/assets/character-2.jpg.asset.json";
import { Eyebrow, Reveal } from "./primitives";

const art = [c0.url, c1.url, c2.url];

export function Characters() {
  return (
    <section className="bg-background py-28 lg:py-40" aria-labelledby="characters-title">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Meet the Characters</Eyebrow>
            <h2 id="characters-title" className="mt-6 font-serif text-4xl text-ivory sm:text-6xl">Three men. <em className="text-gold">One frontier.</em></h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">Character art from the original book cover illustration.</p>
        </Reveal>
        <div className="mt-16 grid gap-px bg-border md:grid-cols-3">
          {characters.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.12}>
              <article className="group relative h-full overflow-hidden bg-background">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={art[i]} alt={`Cover illustration of ${c.name}`} loading="lazy" className="h-full w-full object-cover grayscale-[40%] transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0" />
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="font-display text-[11px] tracking-[0.3em] text-gold uppercase">{c.role}</p>
                  <h3 className="mt-2 font-display text-4xl text-ivory">{c.name}</h3>
                  <p className="mt-4 max-h-40 text-[15px] leading-relaxed text-ivory/80 transition-all duration-700 md:max-h-0 md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100 md:group-focus-within:max-h-40 md:group-focus-within:opacity-100">{c.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

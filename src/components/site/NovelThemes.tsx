import { Compass, Flame, HandHeart, Ship, Fingerprint, Landmark } from "lucide-react";
import { themes } from "@/content/site";
import { Eyebrow, Reveal } from "./primitives";

const icons = [Compass, Flame, HandHeart, Ship, Fingerprint, Landmark];

export function NovelThemes() {
  return (
    <section className="bg-navy py-28 lg:py-40" aria-labelledby="themes-title">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <Eyebrow>Themes of the Novel</Eyebrow>
          <h2 id="themes-title" className="mt-6 font-serif text-4xl leading-tight text-ivory sm:text-5xl">What the frontier <em className="text-gold">asked of them.</em></h2>
        </Reveal>
        <ol className="lg:col-span-7 lg:col-start-6">
          {themes.map((t, i) => {
            const Icon = icons[i] ?? Compass;
            return (
              <Reveal key={t.title} delay={i * 0.05}>
                <li className="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-6 border-t border-border py-8 sm:grid-cols-[4rem_auto_minmax(0,1fr)] sm:items-center sm:gap-10">
                  <span className="hidden font-display text-sm text-gold/60 sm:block">0{i + 1}</span>
                  <Icon className="size-8 shrink-0 text-gold transition-transform duration-500 group-hover:-rotate-6" strokeWidth={1} aria-hidden="true" />
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl text-ivory transition-colors group-hover:text-gold sm:text-3xl">{t.title}</h3>
                    <p className="mt-2 text-muted-foreground">{t.text}</p>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

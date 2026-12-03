import photo from "@/assets/author-photo.jpg.asset.json";
import { Eyebrow, GoldDivider, Reveal } from "./primitives";

export function AboutAuthor() {
  return (
    <section id="author" className="relative bg-charcoal py-28 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-6 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:col-span-5">
          <figure className="relative mx-auto max-w-sm">
            <div className="absolute -inset-4 border border-gold/40" aria-hidden="true" />
            <div className="absolute -inset-8 border border-gold/15" aria-hidden="true" />
            <img src={photo.url} alt="Vintage photograph of Ming C. Scott standing beside a stone wall" loading="lazy" className="relative w-full sepia-[0.35]" width={395} height={626} />
            <figcaption className="mt-10 text-center font-serif text-lg italic text-gold">Ming C. Scott</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <Eyebrow>Behind the Story</Eyebrow>
          <h2 className="mt-6 font-display text-4xl text-ivory sm:text-6xl">Meet Ming C. Scott</h2>
          <p className="mt-4 font-serif text-2xl italic text-gold">Bridging Cultures Through the Art of Storytelling</p>
          <GoldDivider className="mt-8" />
          <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-muted-foreground">
            <p>Ming C. Scott is a Chinese-American author born in China. From a young age she studied dance and traditional music, going on to become a professional in ballet and cultural dance. She served as a cultural advisor for the film “Taipan,” and has always carried a deep passion for literature.</p>
            <p>Her short stories have appeared in a range of Chinese- and English-language publications. Her first historical novel, <em className="text-ivory">“From Beggar to General, the Legend of Lu Rongting,”</em> draws on her Chinese family heritage and modern Chinese history, and was published by China Literature and History Press.</p>
            <p><em className="text-ivory">“Men in the Wild West”</em> is her second historical novel — an exploration of the experiences and contributions of the immigrant pioneers of American history.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

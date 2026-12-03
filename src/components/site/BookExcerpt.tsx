import { useState } from "react";
import { BookOpen } from "lucide-react";
import { excerpt } from "@/content/site";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Eyebrow, GoldButton, Reveal } from "./primitives";

export function BookExcerpt() {
  const [open, setOpen] = useState(false);
  return (
    <section id="excerpt" className="bg-background py-28 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow>An Excerpt</Eyebrow>
          <h2 className="mt-6 font-serif text-4xl leading-tight text-ivory sm:text-5xl">Every Great Journey Begins with a <em className="text-gold">Story.</em></h2>
          <p className="mt-6 text-muted-foreground">Step into the opening pages of the novel — Guangdong, 1864.</p>
          <div className="mt-10"><GoldButton onClick={() => setOpen(true)}><BookOpen className="size-4" /> Read an Excerpt</GoldButton></div>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-7 lg:col-start-6">
          <article className="parchment relative px-8 py-12 shadow-2xl sm:px-16 sm:py-16">
            <p className="text-center font-display text-xs tracking-[0.4em] uppercase opacity-70">{excerpt.chapter}</p>
            <h3 className="mt-3 text-center font-display text-3xl">{excerpt.title}</h3>
            <div className="mx-auto my-8 h-px w-24 bg-bronze/60" />
            <p className="drop-cap font-serif text-xl leading-relaxed">{excerpt.paragraphs[0]} {excerpt.paragraphs[1]}</p>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[oklch(0.86_0.045_75)] to-transparent" />
          </article>
        </Reveal>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="parchment max-h-[88vh] max-w-2xl overflow-y-auto rounded-none border-bronze/40 px-8 py-12 sm:px-14">
          <p className="text-center font-display text-xs tracking-[0.4em] uppercase opacity-70">{excerpt.chapter}</p>
          <DialogTitle className="text-center font-display text-3xl font-normal">{excerpt.title}</DialogTitle>
          <DialogDescription className="sr-only">An excerpt from Men in the Wild West by Ming C. Scott</DialogDescription>
          <div className="mx-auto my-4 h-px w-24 bg-bronze/60" />
          <div className="space-y-5 font-serif text-xl leading-relaxed">
            {excerpt.paragraphs.map((p, i) => <p key={i} className={i === 0 ? "drop-cap" : ""}>{p}</p>)}
          </div>
          <p className="mt-6 text-center text-xs tracking-[0.2em] uppercase opacity-60">Excerpt © 2026 Ming C. Scott</p>
        </DialogContent>
      </Dialog>
    </section>
  );
}

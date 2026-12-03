import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import landscape from "@/assets/frontier-landscape.jpg.asset.json";
import { BookMockup } from "./BookMockup";
import { Eyebrow, GoldButton } from "./primitives";

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 160]);
  const item = (d: number) => ({ initial: reduce ? false : { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] as const } });

  return (
    <section id="home" className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-24">
      <motion.img style={{ y }} src={landscape.url} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-[115%] w-full object-cover opacity-70 saturate-[0.7]" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/80 to-background/30" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-transparent to-background/60" />
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-16 px-6 lg:grid-cols-[1.25fr_1fr] lg:px-12">
        <div>
          <motion.div {...item(0.1)}><Eyebrow>A Historical Novel by Ming C. Scott</Eyebrow></motion.div>
          <motion.h1 {...item(0.25)} className="mt-6 font-display text-5xl leading-[0.95] text-ivory sm:text-7xl xl:text-[6.5rem]">
            Men in the<br /><span className="text-gold">Wild West</span>
          </motion.h1>
          <motion.p {...item(0.45)} className="mt-8 font-serif text-2xl italic text-ivory/90 sm:text-3xl">Two Cultures. One Frontier. An Unforgettable Journey.</motion.p>
          <motion.p {...item(0.6)} className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            From the shores of nineteenth-century China to the rugged mountains of the American West, discover an extraordinary story of courage, cultural conflict, friendship, and the immigrant pioneers who helped shape a nation.
          </motion.p>
          <motion.div {...item(0.75)} className="mt-10 flex flex-wrap gap-4">
            <GoldButton href="#book">Explore the Book</GoldButton>
            <GoldButton href="#excerpt" variant="ghost">Read an Excerpt</GoldButton>
          </motion.div>
        </div>
        <motion.div initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.4 }} className="relative mx-auto w-[70%] max-w-[380px] lg:w-full">
          <div className="absolute -inset-16 -z-10 rounded-full bg-gold/15 blur-3xl" aria-hidden="true" />
          <BookMockup eager />
        </motion.div>
      </div>
      <a href="#book" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.3em] text-gold uppercase" aria-label="Scroll to the book">
        Scroll
        <motion.span animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}><ChevronDown className="size-4" /></motion.span>
      </a>
    </section>
  );
}

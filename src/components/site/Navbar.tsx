import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/content/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-500", scrolled || open ? "border-b border-border bg-background/95 backdrop-blur-md" : "bg-transparent")}>
      <motion.div className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-4 lg:px-12" aria-label="Main">
        <a href="#home" className="shrink-0 leading-none">
          <span className="block font-display text-lg tracking-[0.2em] text-ivory">MING C. SCOTT</span>
          <span className="mt-1 block font-serif text-sm italic text-gold">Historical Novelist</span>
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="text-[13px] tracking-wide text-ivory/80 transition-colors hover:text-gold">{n.label}</a>
            </li>
          ))}
        </ul>
        <a href="#book" className="hidden border border-gold px-5 py-2.5 font-display text-[11px] tracking-[0.22em] text-gold uppercase transition-colors hover:bg-gold hover:text-primary-foreground lg:inline-block">Discover the Book</a>
        <button type="button" className="p-2 text-ivory lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "100dvh" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.45 }} className="overflow-hidden bg-background lg:hidden">
            <ul className="flex flex-col gap-2 px-6 pt-8">
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                  <a href={n.href} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-display text-xl tracking-[0.15em] text-ivory">{n.label}</a>
                </motion.li>
              ))}
            </ul>
            <div className="px-6 pt-8">
              <a href="#book" onClick={() => setOpen(false)} className="block bg-gold py-4 text-center font-display text-xs tracking-[0.25em] text-primary-foreground uppercase">Discover the Book</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

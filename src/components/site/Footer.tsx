import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[oklch(0.11_0.01_240)] pt-20 pb-10">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-12">
        <div className="lg:col-span-2">
          <p className="font-display text-2xl tracking-[0.2em] text-ivory">MING C. SCOTT</p>
          <p className="mt-1 font-serif italic text-gold">Historical Novelist</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">A Chinese-American author bridging cultures through historical fiction — from the Legend of Lu Rongting to the pioneers of the American West.</p>
        </div>
        <nav aria-label="Footer">
          <p className="font-display text-xs tracking-[0.3em] text-gold uppercase">Explore</p>
          <ul className="mt-6 space-y-3 text-sm">
            {nav.map((n) => <li key={n.href}><a href={n.href} className="text-muted-foreground hover:text-gold">{n.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="font-display text-xs tracking-[0.3em] text-gold uppercase">The Book</p>
          <p className="mt-6 font-serif text-lg text-ivory">{site.title}</p>
          <p className="mt-2 text-sm text-muted-foreground">Historical Fiction · 31 Chapters<br />Collingwood Press</p>
          {site.contactEmail && <a href={`mailto:${site.contactEmail}`} className="mt-4 block text-sm text-gold">{site.contactEmail}</a>}
          {site.social.length > 0 && (
            <ul className="mt-4 flex gap-4 text-sm">{site.social.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-gold">{s.label}</a></li>)}</ul>
          )}
        </div>
      </div>
      <div className="mx-auto mt-16 max-w-[1440px] border-t border-border px-6 pt-8 text-xs text-muted-foreground lg:px-12">Copyright © 2026 Ming C. Scott. All rights reserved.</div>
    </footer>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a href="#home" aria-label="Back to top" className={`fixed right-6 bottom-6 z-40 flex size-12 items-center justify-center border border-gold bg-background/90 text-gold transition-all duration-500 hover:bg-gold hover:text-primary-foreground ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
      <ArrowUp className="size-5" />
    </a>
  );
}

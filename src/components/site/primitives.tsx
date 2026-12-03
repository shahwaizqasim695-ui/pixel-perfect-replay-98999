import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("font-display text-xs tracking-[0.35em] text-gold uppercase", className)}>{children}</p>
  );
}

export function GoldDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 text-gold", className)} aria-hidden="true">
      <span className="h-px w-16 bg-linear-to-r from-transparent to-gold/70" />
      <svg width="22" height="10" viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M1 5h6M15 5h6M11 1l4 4-4 4-4-4z" />
      </svg>
      <span className="h-px w-16 bg-linear-to-l from-transparent to-gold/70" />
    </div>
  );
}

export function GoldButton({ href, children, variant = "solid", onClick }: { href?: string; children: ReactNode; variant?: "solid" | "ghost"; onClick?: () => void }) {
  const cls = cn(
    "group inline-flex items-center justify-center gap-3 px-7 py-3.5 font-display text-xs tracking-[0.25em] uppercase transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
    variant === "solid"
      ? "bg-gold text-primary-foreground hover:bg-ivory"
      : "border border-gold/50 text-ivory hover:border-gold hover:bg-gold/10",
  );
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button type="button" onClick={onClick} className={cls}>{children}</button>;
}

import { motion, useReducedMotion } from "framer-motion";
import cover from "@/assets/book-front.jpg.asset.json";
import { cn } from "@/lib/utils";

export function BookMockup({ className, eager = false }: { className?: string; eager?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("[perspective:1800px]", className)}>
      <motion.div
        className="relative mx-auto aspect-[911/1382] w-full [transform-style:preserve-3d]"
        initial={{ rotateY: -22, rotateX: 4 }}
        whileHover={reduce ? undefined : { rotateY: -10, rotateX: 2, y: -8 }}
        transition={{ type: "spring", stiffness: 80, damping: 16 }}
      >
        {/* page block */}
        <div className="absolute inset-y-[1.2%] right-0 w-[5%] translate-x-[96%] bg-linear-to-r from-ivory/90 to-ivory/60 [transform:rotateY(90deg)] [transform-origin:left]" aria-hidden="true" />
        <img src={cover.url} alt="Front cover of Men in the Wild West by Ming C. Scott: three men beneath a full moon over Western mountains" className="relative h-full w-full object-cover shadow-[30px_40px_70px_-20px_rgb(0_0_0/0.9)]" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} width={911} height={1382} />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[6%] bg-linear-to-r from-black/60 via-white/10 to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-transparent via-transparent to-white/10" aria-hidden="true" />
      </motion.div>
    </div>
  );
}

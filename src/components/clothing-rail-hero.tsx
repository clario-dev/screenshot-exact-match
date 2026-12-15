import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

import { createProductWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export type RailGarment = {
  id: string;
  name: string;
  description: string;
  image: string;
  details: string[];
};

type ClothingRailHeroProps = {
  items: RailGarment[];
  eyebrow: string;
  heading: string;
  caption: string;
  autoplay?: boolean;
  action?: ReactNode;
};

export default function ClothingRailHero({ items, eyebrow, heading, caption, autoplay = false, action }: ClothingRailHeroProps) {
  const [active, setActive] = useState(0);
  const dragStart = useRef<number | null>(null);
  const current = items[active] ?? items[0];

  const move = (direction: number) => {
    setActive((index) => (index + direction + items.length) % items.length);
  };

  useEffect(() => {
    if (!autoplay || items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % items.length), 5000);
    return () => window.clearInterval(timer);
  }, [autoplay, items.length]);

  if (!current) return null;

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStart.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    if (Math.abs(distance) > 42) move(distance > 0 ? -1 : 1);
    dragStart.current = null;
  };

  return (
    <section className="overflow-hidden bg-secondary text-secondary-foreground">
      <div className="container-luxe grid min-h-[690px] items-center gap-8 py-14 lg:grid-cols-[0.82fr_1.18fr] lg:py-10">
        <div className="relative z-10 animate-reveal">
          <p className="eyebrow text-primary">{eyebrow}</p>
          <h1 className="mt-5 max-w-xl font-display text-5xl leading-[0.94] font-medium tracking-tight md:text-7xl">{heading}</h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-secondary-foreground/65">{caption}</p>
          <div className="mt-7">{action}</div>
          <div className="mt-10 flex items-center gap-3">
            <button type="button" onClick={() => move(-1)} className="flex size-11 items-center justify-center border border-secondary-foreground/25 transition-colors hover:border-primary hover:text-primary" aria-label="Article précédent"><ArrowLeft /></button>
            <button type="button" onClick={() => move(1)} className="flex size-11 items-center justify-center border border-secondary-foreground/25 transition-colors hover:border-primary hover:text-primary" aria-label="Article suivant"><ArrowRight /></button>
            <span className="ml-2 text-xs tracking-widest text-secondary-foreground/50">0{active + 1} / 0{items.length}</span>
          </div>
        </div>

        <div>
          <div
            className="relative h-[430px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { dragStart.current = null; }}
            role="region"
            aria-roledescription="carrousel"
            aria-label="Portant de jilbabs interactif"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") move(-1);
              if (event.key === "ArrowRight") move(1);
            }}
          >
            <div className="absolute left-[5%] right-[5%] top-7 h-px bg-primary/70" />
            <div className="absolute left-[5%] top-5 size-2 rounded-full bg-primary" />
            <div className="absolute right-[5%] top-5 size-2 rounded-full bg-primary" />
            {items.map((item, index) => {
              const offset = index - active;
              const selected = index === active;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setActive(index)}
                  className="absolute left-1/2 top-12 h-[340px] w-[210px] outline-none transition-transform duration-500 focus-visible:ring-2 focus-visible:ring-ring md:w-[240px]"
                  style={{
                    transform: `translateX(calc(-50% + ${offset * 150}px)) translateY(${selected ? -8 : 34}px) rotate(${offset * 5}deg) scale(${selected ? 1 : 0.88})`,
                    zIndex: selected ? 3 : 2 - Math.abs(offset),
                  }}
                  aria-label={`Afficher ${item.name}`}
                  aria-pressed={selected}
                >
                  <span className="absolute left-1/2 top-[-31px] h-7 w-px bg-primary/70" />
                  <span className="absolute left-1/2 top-[-38px] size-3 -translate-x-1/2 rounded-full border border-primary" />
                  <span className={cn("block size-full overflow-hidden border bg-muted shadow-elegant transition-colors", selected ? "border-primary" : "border-secondary-foreground/15")}>
                    <img src={item.image} alt={item.name} draggable={false} className="size-full object-cover" />
                  </span>
                </button>
              );
            })}
          </div>
          <div className="relative z-10 mx-auto -mt-2 max-w-lg border-t border-primary/40 bg-secondary pt-5 text-center">
            <p className="eyebrow text-primary">{current.details.join(" · ")}</p>
            <h2 className="mt-2 font-display text-3xl">{current.name}</h2>
            <p className="mt-2 text-xs leading-5 text-secondary-foreground/60">{current.description}</p>
            <a href={createProductWhatsAppUrl(current.name, "Jilbab homme")} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline">
              Commander ce modèle <WhatsAppIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

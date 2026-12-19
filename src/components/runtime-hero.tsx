import { staticAssets } from "@/data/static-assets";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { createWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import "./runtime-hero.css";

const heroPoster = staticAssets["hero-toure-kawoura.jpg"];
const heroVideo = staticAssets["hero-toure-kawoura.mp4"];


type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  phase: number;
};

function GoldParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rootStyles = getComputedStyle(document.documentElement);
    const gold = rootStyles.getPropertyValue("--primary").trim();
    const ivory = rootStyles.getPropertyValue("--secondary-foreground").trim();
    let particles: Particle[] = [];
    let animationFrame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(48, Math.max(22, Math.floor((width * height) / 24000)));
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.08 - Math.random() * 0.18,
        radius: 0.7 + Math.random() * 1.8,
        opacity: 0.12 + Math.random() * 0.32,
        phase: index * 0.73 + Math.random() * Math.PI,
      }));
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      for (const particle of particles) {
        particle.x += particle.vx + Math.sin(time * 0.00035 + particle.phase) * 0.08;
        particle.y += particle.vy;
        particle.phase += 0.008;
        if (particle.y < -12) {
          particle.y = height + 12;
          particle.x = Math.random() * width;
        }
        if (particle.x < -12) particle.x = width + 12;
        if (particle.x > width + 12) particle.x = -12;

        const alpha = particle.opacity * (0.65 + Math.sin(particle.phase) * 0.35);
        context.globalAlpha = alpha;
        context.fillStyle = particle.radius > 1.8 ? gold : ivory;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    animationFrame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="runtime-hero__particles" aria-hidden="true" />;
}

export function RuntimeHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    } else {
      video.play().catch(() => undefined);
    }
  }, []);

  return (
    <div className="runtime-hero-root">
      <section className="runtime-hero" aria-labelledby="runtime-hero-title">
        <img className="runtime-hero__poster" src={heroPoster.url} alt="Jilbab Sapphire bleu nuit, sélection Touré Kawoura" />
        <video
          ref={videoRef}
          className="runtime-hero__video"
          src={heroVideo.url}
          poster={heroPoster.url}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="runtime-hero__shade" aria-hidden="true" />
        <GoldParticles />

        <div className="runtime-hero__content">
          <h1 id="runtime-hero-title">
            L’élégance<br />
            en héritage<br />
            <span>à Parakou.</span>
          </h1>
          <div className="runtime-hero__description">
            <p>Vêtements, tapis &amp; pressing —<br />une sélection pensée pour vous.</p>
            <p className="runtime-hero__details">
              Des pièces choisies avec exigence, un accueil attentif et le soin de vos vêtements. Découvrez l’univers Touré Kawoura.
            </p>
            <div className="runtime-hero__ctas">
              <Link to="/collections/$gender/$category" params={{ gender: "hommes", category: "jilbab" }} className="runtime-hero__primary">
                Découvrir la boutique <ArrowRight aria-hidden="true" />
              </Link>
              <a
                className="runtime-hero__secondary"
                href={createWhatsAppUrl("Bonjour Touré Kawoura, je souhaite découvrir votre sélection.")}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="size-5" /> Parler à la boutique
              </a>
            </div>
          </div>
        </div>
        <div className="runtime-hero__fade" aria-hidden="true" />
      </section>
    </div>
  );
}

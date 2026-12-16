import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { videoCategories, videoGalleryCards, type VideoCategory, type VideoGalleryCard } from "@/data/video-gallery";
import "./video-template-gallery.css";

function VideoCard({ card }: { card: VideoGalleryCard }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !reducedMotion) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.08 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <li>
      <a className="video-template" href={card.href} aria-label={`Découvrir ${card.title}`}>
        {card.staticImage ? <img src={card.poster} alt="" loading="lazy" className="absolute inset-0 size-full object-contain" /> : <video
          ref={videoRef}
          src={card.src}
          poster={card.poster}
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="none"
          aria-hidden="true"
        />}
        <span className="video-template__caption">
          <span className="video-template__eyebrow">{card.category}</span>
          <strong>{card.title}</strong>
          <span className="video-template__subtitle">{card.subtitle}</span>
          <span className="video-template__action">Découvrir <ArrowUpRight aria-hidden="true" /></span>
        </span>
      </a>
    </li>
  );
}

export function VideoTemplateGallery() {
  const [category, setCategory] = useState<VideoCategory>("Tous");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const cards = category === "Tous" ? videoGalleryCards : videoGalleryCards.filter((card) => card.category === category);

  const choose = (name: VideoCategory, index: number, focus = false) => {
    setCategory(name);
    if (focus) {
      tabs.current[index]?.focus();
      tabs.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % videoCategories.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + videoCategories.length) % videoCategories.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = videoCategories.length - 1;
    else return;
    event.preventDefault();
    const name = videoCategories[next];
    if (name) choose(name, next, true);
  };

  return (
    <div className="video-template-gallery-root">
      <section className="video-gallery" aria-labelledby="video-gallery-title">
        <div className="video-gallery__content">
          <header>
            <p className="video-gallery__eyebrow">Le vestiaire en vidéo</p>
            <div className="video-gallery__title-row">
              <h2 id="video-gallery-title">Des silhouettes en mouvement, pour chaque instant</h2>
              <Link className="video-gallery__discover" to="/arrivages">Voir tous les arrivages</Link>
            </div>
          </header>
          <div className="video-gallery__body">
            <div className="video-gallery__tabs" role="tablist" aria-label="Univers de la galerie vidéo">
              {videoCategories.map((name, index) => (
                <button
                  key={name}
                  ref={(element) => { tabs.current[index] = element; }}
                  type="button"
                  role="tab"
                  id={`video-tab-${index}`}
                  aria-controls="video-templates"
                  aria-selected={category === name}
                  tabIndex={category === name ? 0 : -1}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  onClick={() => choose(name, index)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div role="tabpanel" id="video-templates" aria-labelledby={`video-tab-${videoCategories.indexOf(category)}`} tabIndex={0}>
              <ul key={category}>
                {cards.map((card) => <VideoCard key={card.id} card={card} />)}
              </ul>
            </div>
          </div>
          <Link className="video-gallery__discover video-gallery__discover--mobile" to="/arrivages">Voir tous les arrivages</Link>
        </div>
      </section>
    </div>
  );
}

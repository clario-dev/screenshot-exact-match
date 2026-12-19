import { staticAssets } from "@/data/static-assets";
import { Link } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Heart, Pause, Play, X } from "lucide-react";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { useHydrated } from "@tanstack/react-router";
import { getCollectionProducts } from "@/data/catalog";
import { createShoeWhatsAppUrl } from "@/lib/whatsapp";
import "./sneaker-product-hero.css";

const black = staticAssets["skechers-detouree-noire.png"];
const grey = staticAssets["skechers-detouree-grise.png"];
const brown = staticAssets["skechers-detouree-marron.png"];
const blue = staticAssets["skechers-detouree-bleue.png"];


const models = getCollectionProducts("hommes", "chaussures");
const looks = [
  { name: "Noir", tint: "#7fd8bd", swatch: "#1d1d1f", image: black.url },
  { name: "Gris", tint: "#ff9f6e", swatch: "#e4e4e4", image: grey.url },
  { name: "Marron", tint: "#dba778", swatch: "#76513b", image: brown.url },
  { name: "Bleu", tint: "#5b7cff", swatch: "#2f4fd0", image: blue.url },
];
type Vars = CSSProperties & { [key: `--${string}`]: string | number };

export default function SneakerProductHero({ collectionPage = false }: { collectionPage?: boolean }) {
  const [selected, setSelected] = useState(1);
  const [size, setSize] = useState("");
  const [liked, setLiked] = useState(false);
  const [paused, setPaused] = useState(false);
  const [viewer, setViewer] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [loupe, setLoupe] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const hydrated = useHydrated();
  const shoe = models[selected];
  const look = looks[selected];
  if (!shoe || !look) return null;
  const Heading = collectionPage ? "h1" : "h2";
  function choose(index: number) { setSelected(index); setZoom(false); setLoupe(false); }
  function move(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    setPointer({ x: Math.max(0, Math.min(100, (event.clientX - box.left) / box.width * 100)), y: Math.max(0, Math.min(100, (event.clientY - box.top) / box.height * 100)) });
  }
  return (
    <section aria-label="La sélection chaussures" className="tk-sneaker" data-paused={paused} style={{ "--snp-tint": look.tint, "--mx": `${(pointer.x - 50) / 8}%`, "--my": `${(pointer.y - 50) / 8}%` } as Vars}>
      {looks.map((item, i) => <span key={item.name} aria-hidden="true" className="snp-bg" data-on={i === selected} style={{ "--t": item.tint } as Vars} />)}
      <div className="snp-body">
        <div className="snp-info">
          <p className="snp-eyebrow">Chaussures homme</p>
          <Heading className="snp-title">Skechers<br />GO WALK</Heading>
          <p className="snp-desc">{shoe.description} Quatre couleurs pour accompagner votre quotidien. Choisissez votre modèle et contactez Touré Kawoura pour l’acheter.</p>
          <div className="snp-thumbs" aria-label="Photos des modèles">
            {looks.map((item, i) => <button key={item.name} type="button" className="snp-thumb" aria-label={`Voir la photo ${item.name}`} onClick={() => { choose(i); setViewer(true); }}><img src={item.image} alt="" width={120} height={75} loading="lazy" /></button>)}
          </div>
          {collectionPage ? <a href="#modeles" className="snp-link">Tous les modèles <ArrowRight size={14} /></a> : <Link to="/collections/$gender/$category" params={{ gender: "hommes", category: "chaussures" }} className="snp-link">Collection homme <ArrowRight size={14} /></Link>}
        </div>
        <div className="snp-stage" onPointerMove={move} onPointerDown={(event) => { if (event.pointerType === "mouse") { event.currentTarget.setPointerCapture(event.pointerId); setLoupe(true); } }} onPointerUp={() => setLoupe(false)} onPointerCancel={() => setLoupe(false)} onPointerLeave={() => setLoupe(false)}>
          <span key={`word-${selected}`} className="snp-word" aria-hidden="true">{look.name}</span>
          <span className="snp-floor" aria-hidden="true" />
          <div className="snp-reflects" aria-hidden="true"><img key={look.image} src={look.image} alt="" width={1200} height={750} loading="lazy" className="snp-shoe snp-reflect" /></div>
          <div className="snp-float"><div className="snp-tilt" style={{ transform: paused ? "none" : `perspective(1000px) rotateX(${(50 - pointer.y) / 18}deg) rotateY(${(pointer.x - 50) / 18}deg)` }}>
            <img key={look.image} src={look.image} alt={shoe.name} width={1200} height={750} loading={collectionPage ? "eager" : "lazy"} fetchPriority={collectionPage ? "high" : "auto"} draggable={false} className="snp-shoe snp-main-shoe" />
            <span aria-hidden="true" className="snp-shoe snp-sheen" style={{ maskImage: `url("${look.image}")` }} />
          </div></div>
          <span aria-hidden="true" className="snp-loupe" data-on={loupe} style={{ left: `${pointer.x}%`, top: `${pointer.y}%`, backgroundImage: `url("${look.image}")`, backgroundPosition: `${pointer.x}% ${pointer.y}%` }} />
          <button type="button" className="snp-hint" onClick={() => setViewer(true)}>Maintenir pour zoomer · Voir en grand</button>
        </div>
        <div className="snp-buy">
          <label className="snp-label" htmlFor={collectionPage ? "shoe-size-collection" : "shoe-size-home"}>POINTURE</label>
          <input id={collectionPage ? "shoe-size-collection" : "shoe-size-home"} aria-label="Votre pointure (facultatif)" className="snp-size-input" value={size} onChange={(event) => setSize(event.target.value)} maxLength={20} placeholder="Votre pointure" />
          <p className="snp-stock">Disponibilité à confirmer</p>
          <div className="snp-row"><span className="snp-label">PRIX</span><span key={selected} className="snp-price">15 000 <small>FCFA</small></span></div>
          <span className="snp-label snp-colour">COULEUR</span>
          <div className="snp-swatches" role="group" aria-label="Couleur">
            {looks.map((item, i) => <button key={item.name} type="button" className="snp-swatch" aria-label={`Choisir le modèle ${item.name}`} aria-pressed={i === selected} style={{ "--sw": item.swatch } as Vars} onClick={() => choose(i)} />)}
          </div>
          <p className="snp-model" aria-live="polite">{shoe.name}</p>
          <div className="snp-actions">
            <a className="snp-cta" href={createShoeWhatsAppUrl(shoe.name, size)} target="_blank" rel="noreferrer">Acheter</a>
            <button type="button" className="snp-like" aria-label="J’aime ce modèle" aria-pressed={liked} onClick={() => setLiked(!liked)}><Heart size={24} />{liked && <span className="snp-burst" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <Heart key={i} size={12} style={{ "--i": i } as Vars} />)}</span>}</button>
          </div>
          {hydrated && <button type="button" className="snp-pause" onClick={() => setPaused(!paused)}>{paused ? <Play size={12} /> : <Pause size={12} />}{paused ? "Reprendre les animations" : "Pause des animations"}</button>}
        </div>
      </div>
      <Dialog.Root open={viewer} onOpenChange={setViewer}><Dialog.Portal><Dialog.Overlay className="snp-scrim" /><Dialog.Content className="snp-viewer" aria-describedby={undefined}>
        <Dialog.Title className="snp-viewer-title">{shoe.name}</Dialog.Title>
        <div className="snp-frame" style={{ "--snp-tint": look.tint } as Vars}><button type="button" aria-label={zoom ? "Réduire la photo" : "Agrandir la photo"} aria-pressed={zoom} className="snp-zoom" onClick={() => setZoom(!zoom)}><img src={look.image} alt={shoe.name} width={1200} height={750} style={{ transform: zoom ? "scale(1.8)" : "none" }} /></button></div>
        <div className="snp-vbar"><button type="button" aria-label="Modèle précédent" onClick={() => choose((selected + 3) % 4)}><ArrowLeft /></button><span>{selected + 1} / 4 · Cliquer pour zoomer</span><button type="button" aria-label="Modèle suivant" onClick={() => choose((selected + 1) % 4)}><ArrowRight /></button><Dialog.Close aria-label="Fermer la photo"><X /></Dialog.Close></div>
      </Dialog.Content></Dialog.Portal></Dialog.Root>
    </section>
  );
}

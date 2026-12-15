import abayaPoster from "@/assets/abaya-kuwait-noire.webp.asset.json";
import hatsPoster from "@/assets/chapeaux-hommes.jpg.asset.json";
import womenShoesPoster from "@/assets/chaussures-femmes.jpg.asset.json";
import menShoesPoster from "@/assets/chaussures-hommes.jpg.asset.json";
import hijabPoster from "@/assets/hijab.jpg.asset.json";
import beigePoster from "@/assets/jilbab-homme-beige.jpg.asset.json";
import bluePoster from "@/assets/jilbab-homme-bleu.jpg.asset.json";
import blackPoster from "@/assets/jilbab-homme-noir.jpg.asset.json";
import watchesPoster from "@/assets/montres.jpg.asset.json";
import pressingPoster from "@/assets/pressing.jpg.asset.json";
import rugsPoster from "@/assets/tapis.jpg.asset.json";
import abayaVideo from "@/assets/video-abaya.mp4.asset.json";
import essentialVideo from "@/assets/video-essential.mp4.asset.json";
import floraVideo from "@/assets/video-flora.mp4.asset.json";
import heritageVideo from "@/assets/video-heritage.mp4.asset.json";
import hijabVideo from "@/assets/video-hijab.mp4.asset.json";
import onyxVideo from "@/assets/video-onyx.mp4.asset.json";
import ottomanVideo from "@/assets/video-ottoman.mp4.asset.json";
import saharaVideo from "@/assets/video-sahara.mp4.asset.json";
import sapphireDetailVideo from "@/assets/video-sapphire-detail.mp4.asset.json";
import sapphireVideo from "@/assets/video-sapphire.mp4.asset.json";
import soinVideo from "@/assets/video-soin.mp4.asset.json";
import terraVideo from "@/assets/video-terra.mp4.asset.json";

export const videoCategories = ["Tous", "Hommes", "Femmes", "Chaussures", "Accessoires", "Maison & soin"] as const;
export type VideoCategory = (typeof videoCategories)[number];

type GalleryPath =
  | "/collections/hommes/jilbab"
  | "/collections/femmes/jilbab"
  | "/collections/femmes/hijab"
  | "/collections/hommes/chaussures"
  | "/collections/femmes/chaussures"
  | "/collections/hommes/chapeaux"
  | "/collections/hommes/montres"
  | "/tapis"
  | "/pressing";

export type VideoGalleryCard = {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<VideoCategory, "Tous">;
  href: GalleryPath;
  src: string;
  poster: string;
};

export const videoGalleryCards: VideoGalleryCard[] = [
  { id: "sapphire", title: "Jilbab Sapphire", subtitle: "Bleu nuit · Col officier", category: "Hommes", href: "/collections/hommes/jilbab", src: sapphireVideo.url, poster: bluePoster.url },
  { id: "abaya", title: "Abaya Koweït", subtitle: "Noire · Bordures ivoire", category: "Femmes", href: "/collections/femmes/jilbab", src: abayaVideo.url, poster: abayaPoster.url },
  { id: "terra", title: "Sneakers Terra", subtitle: "Tons chauds · Ligne urbaine", category: "Chaussures", href: "/collections/hommes/chaussures", src: terraVideo.url, poster: menShoesPoster.url },
  { id: "heritage", title: "Montre Héritage", subtitle: "Cadran classique · Bracelet brun", category: "Accessoires", href: "/collections/hommes/montres", src: heritageVideo.url, poster: watchesPoster.url },
  { id: "hijab", title: "Hijab Essential", subtitle: "Noir · Finitions lumineuses", category: "Femmes", href: "/collections/femmes/hijab", src: hijabVideo.url, poster: hijabPoster.url },
  { id: "onyx", title: "Jilbab Onyx", subtitle: "Noir · Tombé fluide", category: "Hommes", href: "/collections/hommes/jilbab", src: onyxVideo.url, poster: blackPoster.url },
  { id: "flora", title: "Escarpins Flora", subtitle: "Motif floral · Allure affirmée", category: "Chaussures", href: "/collections/femmes/chaussures", src: floraVideo.url, poster: womenShoesPoster.url },
  { id: "ottoman", title: "Tapis Ottoman", subtitle: "Motifs délicats · Esprit maison", category: "Maison & soin", href: "/tapis", src: ottomanVideo.url, poster: rugsPoster.url },
  { id: "sahara", title: "Jilbab Sahara", subtitle: "Teinte naturelle · Col brodé", category: "Hommes", href: "/collections/hommes/jilbab", src: saharaVideo.url, poster: beigePoster.url },
  { id: "essential", title: "Casquette Essential", subtitle: "Sobre · Style contemporain", category: "Accessoires", href: "/collections/hommes/chapeaux", src: essentialVideo.url, poster: hatsPoster.url },
  { id: "soin", title: "Soin expert", subtitle: "Lavage · Repassage · Finitions", category: "Maison & soin", href: "/pressing", src: soinVideo.url, poster: pressingPoster.url },
  { id: "sapphire-detail", title: "Détail Sapphire", subtitle: "Finitions · Allure en mouvement", category: "Hommes", href: "/collections/hommes/jilbab", src: sapphireDetailVideo.url, poster: bluePoster.url },
];

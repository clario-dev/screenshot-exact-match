import { staticAssets } from "@/data/static-assets";

const abayaPoster = staticAssets["abaya-kuwait-noire.webp"];
const hatsPoster = staticAssets["chapeau-brode-rayures.jpg"];
const womenShoesPoster = staticAssets["chaussures-femmes.jpg"];
const menShoesPoster = staticAssets["chaussures-hommes.jpg"];
const hijabPoster = staticAssets["hijab.jpg"];
const beigePoster = staticAssets["jilbab-homme-beige.jpg"];
const bluePoster = staticAssets["jilbab-homme-bleu.jpg"];
const blackPoster = staticAssets["jilbab-homme-noir.jpg"];
const watchesPoster = staticAssets["montres.jpg"];
const pressingPoster = staticAssets["pressing.jpg"];
const rugsPoster = staticAssets["tapis.jpg"];
const abayaVideo = staticAssets["video-abaya.mp4"];
const floraVideo = staticAssets["video-flora.mp4"];
const heritageVideo = staticAssets["video-heritage.mp4"];
const hijabVideo = staticAssets["video-hijab.mp4"];
const onyxVideo = staticAssets["video-onyx.mp4"];
const ottomanVideo = staticAssets["video-ottoman.mp4"];
const saharaVideo = staticAssets["video-sahara.mp4"];
const sapphireDetailVideo = staticAssets["video-sapphire-detail.mp4"];
const sapphireVideo = staticAssets["video-sapphire.mp4"];
const soinVideo = staticAssets["video-soin.mp4"];
const terraVideo = staticAssets["video-terra.mp4"];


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
  staticImage?: boolean;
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
  { id: "essential", title: "Chapeaux brodés", subtitle: "Motifs · Tradition & allure", category: "Accessoires", href: "/collections/hommes/chapeaux", src: hatsPoster.url, poster: hatsPoster.url, staticImage: true },
  { id: "soin", title: "Soin expert", subtitle: "Lavage · Repassage · Finitions", category: "Maison & soin", href: "/pressing", src: soinVideo.url, poster: pressingPoster.url },
  { id: "sapphire-detail", title: "Détail Sapphire", subtitle: "Finitions · Allure en mouvement", category: "Hommes", href: "/collections/hommes/jilbab", src: sapphireDetailVideo.url, poster: bluePoster.url },
];

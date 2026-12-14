import abayaImage from "@/assets/abaya-kuwait-noire.webp.asset.json";
import hatsImage from "@/assets/chapeaux-hommes.jpg.asset.json";
import womenShoesImage from "@/assets/chaussures-femmes.jpg.asset.json";
import menShoesImage from "@/assets/chaussures-hommes.jpg.asset.json";
import hijabImage from "@/assets/hijab.jpg.asset.json";
import beigeJilbabImage from "@/assets/jilbab-homme-beige.jpg.asset.json";
import blueJilbabImage from "@/assets/jilbab-homme-bleu.jpg.asset.json";
import blackJilbabImage from "@/assets/jilbab-homme-noir.jpg.asset.json";
import watchesImage from "@/assets/montres.jpg.asset.json";
import pressingImage from "@/assets/pressing.jpg.asset.json";
import rugsImage from "@/assets/tapis.jpg.asset.json";

export const WHATSAPP_NUMBER = "22995553763";
export const WHATSAPP_DISPLAY = "+229 95 55 37 63";
export const BOUTIQUE_ADDRESS = "Petit Père, von du Collège Roger Lafia, Parakou";

export type Collection = {
  id: string;
  gender: "hommes" | "femmes";
  category: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  gender: "hommes" | "femmes" | "maison";
  category: string;
  image: string;
  isNew?: boolean;
  price?: number;
};

export const collections: Collection[] = [
  {
    id: "hommes-jilbab",
    gender: "hommes",
    category: "jilbab",
    name: "Jilbab homme",
    shortName: "Jilbabs",
    description: "Des coupes longues et nettes, pensées pour allier allure, aisance et distinction.",
    image: blueJilbabImage.url,
  },
  {
    id: "hommes-chaussures",
    gender: "hommes",
    category: "chaussures",
    name: "Chaussures homme",
    shortName: "Chaussures",
    description: "Une sélection de chaussures pour accompagner chaque silhouette avec caractère.",
    image: menShoesImage.url,
  },
  {
    id: "hommes-chapeaux",
    gender: "hommes",
    category: "chapeaux",
    name: "Chapeaux hommes",
    shortName: "Chapeaux",
    description: "La touche finale qui structure une tenue, du quotidien aux occasions habillées.",
    image: hatsImage.url,
  },
  {
    id: "hommes-montres",
    gender: "hommes",
    category: "montres",
    name: "Montres",
    shortName: "Montres",
    description: "Des pièces au design affirmé pour marquer le temps avec élégance.",
    image: watchesImage.url,
  },
  {
    id: "femmes-jilbab",
    gender: "femmes",
    category: "jilbab",
    name: "Jilbab femme",
    shortName: "Abayas & jilbabs",
    description: "Des lignes fluides et des finitions délicates pour une allure élégante en toute occasion.",
    image: abayaImage.url,
  },
  {
    id: "femmes-chaussures",
    gender: "femmes",
    category: "chaussures",
    name: "Chaussures femme",
    shortName: "Chaussures",
    description: "Des silhouettes féminines et affirmées, choisies pour sublimer chaque pas.",
    image: womenShoesImage.url,
  },
  {
    id: "femmes-hijab",
    gender: "femmes",
    category: "hijab",
    name: "Hijab",
    shortName: "Hijabs",
    description: "Des essentiels faciles à porter et à associer, dans des teintes intemporelles.",
    image: hijabImage.url,
  },
];

export const products: Product[] = [
  {
    id: "jilbab-sapphire",
    name: "Jilbab Sapphire",
    description: "Jilbab homme bleu nuit, col officier contrasté et coupe longue.",
    gender: "hommes",
    category: "jilbab",
    image: blueJilbabImage.url,
    isNew: true,
  },
  {
    id: "jilbab-onyx",
    name: "Jilbab Onyx",
    description: "Une silhouette noire épurée, au tombé fluide et aux finitions discrètes.",
    gender: "hommes",
    category: "jilbab",
    image: blackJilbabImage.url,
  },
  {
    id: "jilbab-sahara",
    name: "Jilbab Sahara",
    description: "Une teinte naturelle rehaussée de finitions bordeaux et d’un col brodé.",
    gender: "hommes",
    category: "jilbab",
    image: beigeJilbabImage.url,
  },
  {
    id: "abaya-kuwait-black-stripe",
    name: "Abaya Koweït Black Stripe",
    description: "Abaya noire ample, bordures ivoire et manches évasées.",
    gender: "femmes",
    category: "jilbab",
    image: abayaImage.url,
    isNew: true,
  },
  {
    id: "sneakers-terra",
    name: "Sneakers Terra",
    description: "Une sneaker aux tons chauds, facile à porter au quotidien.",
    gender: "hommes",
    category: "chaussures",
    image: menShoesImage.url,
  },
  {
    id: "escarpins-flora",
    name: "Escarpins Flora",
    description: "Un escarpin coloré à motif floral pour une silhouette remarquée.",
    gender: "femmes",
    category: "chaussures",
    image: womenShoesImage.url,
  },
  {
    id: "casquette-essential",
    name: "Casquette Essential",
    description: "Une casquette intemporelle au style sobre et contemporain.",
    gender: "hommes",
    category: "chapeaux",
    image: hatsImage.url,
  },
  {
    id: "montre-heritage",
    name: "Montre Héritage",
    description: "Un cadran classique et un bracelet brun pour une élégance durable.",
    gender: "hommes",
    category: "montres",
    image: watchesImage.url,
    isNew: true,
  },
  {
    id: "hijab-noir-essential",
    name: "Hijab Noir Essential",
    description: "Un hijab noir sobre, pensé pour compléter les abayas de la collection.",
    gender: "femmes",
    category: "hijab",
    image: hijabImage.url,
  },
  {
    id: "tapis-ottoman",
    name: "Tapis Ottoman",
    description: "Un tapis aux motifs délicats pour apporter chaleur et caractère à votre intérieur.",
    gender: "maison",
    category: "tapis",
    image: rugsImage.url,
    isNew: true,
  },
];

export const pressingServices = [
  "Lavage",
  "Nettoyage et entretien des vêtements",
  "Repassage",
  "Entretien des jilbabs",
  "Entretien des vêtements délicats",
  "Entretien du linge de maison",
];

export const pressingPhoto = pressingImage.url;
export const rugsPhoto = rugsImage.url;
export const abayaPhoto = abayaImage.url;
export const blueJilbabPhoto = blueJilbabImage.url;
export const blackJilbabPhoto = blackJilbabImage.url;
export const beigeJilbabPhoto = beigeJilbabImage.url;

export function getCollection(gender: string, category: string) {
  return collections.find((collection) => collection.gender === gender && collection.category === category);
}

export function getCollectionProducts(gender: string, category: string) {
  return products.filter((product) => product.gender === gender && product.category === category);
}

import abayaImage from "@/assets/abaya-kuwait-noire.webp.asset.json";
import hatsImage from "@/assets/chapeau-brode-losanges.webp.asset.json";
import geometricHat from "@/assets/chapeau-brode-geometrique.jpg.asset.json";
import starHat from "@/assets/chapeau-brode-etoiles.webp.asset.json";
import stripedHat from "@/assets/chapeau-brode-rayures.jpg.asset.json";
import blueHat from "@/assets/chapeau-brode-bleu.jpg.asset.json";
import womenShoesImage from "@/assets/chaussures-femmes.jpg.asset.json";
import menShoesImage from "@/assets/chaussure-marche-noire.webp.asset.json";
import greyShoe from "@/assets/chaussure-marche-grise.webp.asset.json";
import brownShoe from "@/assets/chaussure-marche-marron.jpg.asset.json";
import blueShoe from "@/assets/chaussure-marche-bleue.jpg.asset.json";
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
  imageFit?: "contain";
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
    description: "Chapeaux traditionnels brodés : motifs géométriques, jeux de rayures et nuances de bleu pour accompagner vos tenues.",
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
    id: "chaussure-marche-noire",
    name: "Chaussure de marche noire",
    description: "Une ligne sans lacets, un dessus sombre et une semelle contrastée.",
    gender: "hommes",
    category: "chaussures",
    image: menShoesImage.url,
    imageFit: "contain",
  },
  { id: "chaussure-marche-grise", name: "Chaussure de marche grise", description: "Une teinte grise et une silhouette sportive facile à associer.", gender: "hommes", category: "chaussures", image: greyShoe.url, imageFit: "contain" },
  { id: "chaussure-marche-marron", name: "Chaussure de marche marron", description: "Des tons terre et une semelle claire pour une allure décontractée.", gender: "hommes", category: "chaussures", image: brownShoe.url, imageFit: "contain" },
  { id: "chaussure-marche-bleue", name: "Chaussure de marche bleue", description: "Un bleu affirmé, souligné par une semelle claire.", gender: "hommes", category: "chaussures", image: blueShoe.url, imageFit: "contain" },
  {
    id: "escarpins-flora",
    name: "Escarpins Flora",
    description: "Un escarpin coloré à motif floral pour une silhouette remarquée.",
    gender: "femmes",
    category: "chaussures",
    image: womenShoesImage.url,
  },
  {
    id: "chapeau-brode-losanges",
    name: "Chapeau brodé à losanges",
    description: "Un chapeau sombre, rythmé par de fines broderies en losanges.",
    gender: "hommes",
    category: "chapeaux",
    image: hatsImage.url,
    imageFit: "contain",
  },
  { id: "chapeau-brode-geometrique", name: "Chapeau brodé géométrique", description: "Des motifs bleus réguliers sur un fond sombre.", gender: "hommes", category: "chapeaux", image: geometricHat.url, imageFit: "contain" },
  { id: "chapeau-brode-etoiles", name: "Chapeau brodé à étoiles", description: "Une forme cylindrique et des motifs étoilés délicatement brodés.", gender: "hommes", category: "chapeaux", image: starHat.url, imageFit: "contain" },
  { id: "chapeau-brode-rayures", name: "Chapeau brodé à rayures", description: "Des lignes verticales et des détails bleus sur une base sombre.", gender: "hommes", category: "chapeaux", image: stripedHat.url, imageFit: "contain" },
  { id: "chapeau-brode-bleu", name: "Chapeau brodé bleu", description: "Une palette de bleus et des frises géométriques.", gender: "hommes", category: "chapeaux", image: blueHat.url, imageFit: "contain" },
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

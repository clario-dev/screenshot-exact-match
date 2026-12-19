import { staticAssets } from "@/data/static-assets";

const abayaImage = staticAssets["abaya-kuwait-noire.webp"];
const hatsImage = staticAssets["chapeau-brode-losanges.webp"];
const starHat = staticAssets["chapeau-brode-etoiles.webp"];
const stripedHat = staticAssets["chapeau-brode-rayures.jpg"];
const womenShoesImage = staticAssets["chaussures-femmes.jpg"];
const menShoesImage = staticAssets["chaussure-marche-noire.webp"];
const greyShoe = staticAssets["chaussure-marche-grise.webp"];
const brownShoe = staticAssets["chaussure-marche-marron.jpg"];
const blueShoe = staticAssets["chaussure-marche-bleue.jpg"];
const hijabImage = staticAssets["hijab.jpg"];
const beigeJilbabImage = staticAssets["jilbab-homme-beige.jpg"];
const blueJilbabImage = staticAssets["jilbab-homme-bleu.jpg"];
const blackJilbabImage = staticAssets["jilbab-homme-noir.jpg"];
const watchesImage = staticAssets["montres.jpg"];
const pressingImage = staticAssets["pressing.jpg"];
const rugsImage = staticAssets["tapis.jpg"];


export const WHATSAPP_NUMBER = "22995553763";
export const WHATSAPP_DISPLAY = "+229 95 55 37 63";
export const BOUTIQUE_ADDRESS = "Petit Père, von du Collège Roger Lafia, Parakou";
export const SHOE_PRICE = 15000;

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
    image: stripedHat.url,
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
    name: "Skechers GO WALK · Noir",
    description: "Une ligne sans lacets, un dessus sombre et une semelle contrastée.",
    gender: "hommes",
    category: "chaussures",
    image: menShoesImage.url,
    imageFit: "contain",
    price: SHOE_PRICE,
  },
  { id: "chaussure-marche-grise", name: "Skechers GO WALK · Gris", description: "Une teinte grise et une silhouette sportive facile à associer.", gender: "hommes", category: "chaussures", image: greyShoe.url, imageFit: "contain", price: SHOE_PRICE },
  { id: "chaussure-marche-marron", name: "Skechers GO WALK · Marron", description: "Des tons terre et une semelle claire pour une allure décontractée.", gender: "hommes", category: "chaussures", image: brownShoe.url, imageFit: "contain", price: SHOE_PRICE },
  { id: "chaussure-marche-bleue", name: "Skechers GO WALK · Bleu", description: "Un bleu affirmé, souligné par une semelle claire.", gender: "hommes", category: "chaussures", image: blueShoe.url, imageFit: "contain", price: SHOE_PRICE },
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
  { id: "chapeau-brode-etoiles", name: "Chapeau brodé à étoiles", description: "Une forme cylindrique et des motifs étoilés délicatement brodés.", gender: "hommes", category: "chapeaux", image: starHat.url, imageFit: "contain" },
  { id: "chapeau-brode-rayures", name: "Chapeau brodé à rayures", description: "Des lignes verticales et des détails bleus sur une base sombre.", gender: "hommes", category: "chapeaux", image: stripedHat.url, imageFit: "contain" },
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

import { SHOE_PRICE, WHATSAPP_NUMBER } from "@/data/catalog";

export type PressingRequest = {
  name: string;
  phone: string;
  city: string;
  clothing: string;
  quantity: string;
  service: string;
};

export type ContactRequest = {
  name: string;
  phone: string;
  subject: string;
  message: string;
};

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function createProductWhatsAppUrl(productName: string, collectionName: string) {
  return createWhatsAppUrl(
    `Bonjour Touré Kawoura, je souhaite acheter maintenant l’article « ${productName} » de la collection ${collectionName}. Merci de me confirmer sa disponibilité et les modalités d’achat.`,
  );
}

export function createShoeWhatsAppUrl(productName: string, size: string) {
  return createWhatsAppUrl([
    `Bonjour Touré Kawoura, je souhaite acheter l’article « ${productName} » de la collection Chaussures homme au prix de ${SHOE_PRICE.toLocaleString("fr-FR")} FCFA.`,
    ...(size.trim() ? [`Pointure souhaitée : ${size.trim()}`] : []),
    "Pouvez-vous me confirmer la disponibilité et les modalités d’achat ? Merci.",
  ].join("\n"));
}

export function createPressingWhatsAppUrl(request: PressingRequest) {
  const message = [
    "Bonjour Touré Kawoura, je souhaite faire une demande de pressing.",
    "",
    `Nom : ${request.name}`,
    `Téléphone : ${request.phone}`,
    `Ville : ${request.city}`,
    `Type de vêtements ou linge : ${request.clothing}`,
    `Quantité : ${request.quantity}`,
    `Service souhaité : ${request.service}`,
  ].join("\n");

  return createWhatsAppUrl(message);
}

export function createContactWhatsAppUrl(request: ContactRequest) {
  const message = [
    "Bonjour Touré Kawoura,",
    request.message,
    "",
    `Nom : ${request.name}`,
    `Téléphone : ${request.phone}`,
    `Sujet : ${request.subject}`,
  ].join("\n");

  return createWhatsAppUrl(message);
}

import { WHATSAPP_NUMBER } from "@/data/catalog";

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
    `Bonjour Touré Kawoura, je souhaite commander l’article « ${productName} » de la collection ${collectionName}. Est-il disponible ? Merci.`,
  );
}

export function createShoeWhatsAppUrl(productName: string, size: string) {
  return createWhatsAppUrl([
    `Bonjour Touré Kawoura, je souhaite commander l’article « ${productName} » de la collection Chaussures homme.`,
    ...(size.trim() ? [`Pointure souhaitée : ${size.trim()}`] : []),
    "Pouvez-vous me confirmer le prix et la disponibilité ? Merci.",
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

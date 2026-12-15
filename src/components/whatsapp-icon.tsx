import whatsappAsset from "@/assets/whatsapp-logo.png.asset.json";
import { cn } from "@/lib/utils";

/** Pastille WhatsApp fournie par la boutique, utilisée à la place de l'icône générique. */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <img
      src={whatsappAsset.url}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={cn("size-4 shrink-0 object-contain", className)}
    />
  );
}

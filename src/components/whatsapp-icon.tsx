import { staticAssets } from "@/data/static-assets";
import { cn } from "@/lib/utils";

const whatsappAsset = staticAssets["whatsapp-logo.png"];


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

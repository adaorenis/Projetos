import { createWhatsAppUrl } from "@/lib/whatsapp";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { WhatsAppIcon } from "./WhatsAppIcon";

type WhatsAppCTAProps = {
  children: string;
  eventName?: string;
  message?: string;
  className?: string;
};

export function WhatsAppCTA({
  children,
  eventName,
  message,
  className,
}: WhatsAppCTAProps) {
  return (
    <MagneticButton
      className={className}
      href={createWhatsAppUrl({ message })}
      target="_blank"
      rel="noreferrer"
      data-event={eventName}
      data-cursor="WhatsApp"
    >
      <ScrollWords as="span" text={children} />
      <WhatsAppIcon />
    </MagneticButton>
  );
}

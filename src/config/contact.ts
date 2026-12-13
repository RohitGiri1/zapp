/**
 * Centralized WhatsApp configuration for the "Contact the Engineer" flow.
 * Format: International country code + digits only (e.g. "919814240114").
 */
export const WHATSAPP_NUMBER: string = '919814240114';

export function isWhatsAppConfigured(): boolean {
  return (
    WHATSAPP_NUMBER !== 'REPLACE_WITH_ROHIT_WHATSAPP_NUMBER' &&
    /^\d{8,15}$/.test(WHATSAPP_NUMBER)
  );
}

export function buildWhatsAppMessage(name: string, position: string): string {
  const cleanName = name.trim();
  const cleanPosition = position.trim();
  return `Hi Rohit, I'm ${cleanName}, ${cleanPosition} of ZAPP. I want to discuss further on this proposal.`;
}

export function buildWhatsAppUrl(name: string, position: string): string {
  const message = buildWhatsAppMessage(name, position);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

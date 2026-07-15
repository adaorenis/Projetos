const DEFAULT_MESSAGE = `Olá! Conheci a Melivora pelo site e quero entender qual estrutura de marketing faz sentido para o meu negócio.

Empresa:
Segmento:
Principal desafio:`;

export type WhatsAppParams = {
  phone?: string;
  message?: string;
};

export function createWhatsAppUrl({
  phone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE,
  message = DEFAULT_MESSAGE,
}: WhatsAppParams = {}) {
  const normalizedPhone = phone?.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);

  if (!normalizedPhone) {
    return `https://wa.me/?text=${encodedMessage}`;
  }

  return `https://wa.me/${normalizedPhone}?text=${encodedMessage}`;
}

export function createBriefingMessage(fields: Record<string, string>) {
  const lines = Object.entries(fields)
    .filter(([, value]) => value.trim().length > 0)
    .map(([key, value]) => `${key}: ${value.trim()}`);

  return `Olá! Quero uma análise inicial da Melivora.\n\n${lines.join("\n")}`;
}

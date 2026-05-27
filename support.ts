export const SUPPORT_WHATSAPP = "33651931663";

export function buildWhatsAppUrl(params: {
  email: string;
  userId: string;
  createdAt: string;
  plan: string;
}): string {
  const message = `Bonjour, je souhaite activer mon compte Infinite Photos.

Email : ${params.email}
User ID : ${params.userId}
Plan : ${params.plan}
Date inscription : ${params.createdAt}

Merci.`;

  return `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

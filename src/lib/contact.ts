export const WHATSAPP_NUMBER = "5521990585036";
export const AVAILABLE_DAYS = [
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
] as const;
export const AVAILABLE_TIMES = ["19h", "20h", "21h"] as const;

export function whatsappUrl(message: string) {
  const encodedMessage = encodeURIComponent(message);
  const { maxTouchPoints, userAgent } = window.navigator;
  const isMobileDevice =
    /Android|iPhone|iPad|iPod/i.test(userAgent) ||
    (maxTouchPoints > 1 && /Macintosh/i.test(userAgent));

  return isMobileDevice
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
    : `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;
}

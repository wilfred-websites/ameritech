/**
 * Live WhatsApp sending stays off until AmeriTech confirms the destination number.
 * Put the confirmed number here as digits only, with country code and no plus sign
 * (example: 14435550100). Then set liveSendingEnabled to true.
 */
export const contactConfig = {
  whatsappNumber: '',
  liveSendingEnabled: false,
} as const

export function canSendWhatsApp(): boolean {
  return (
    contactConfig.liveSendingEnabled &&
    /^\d{8,15}$/.test(contactConfig.whatsappNumber)
  )
}

export function whatsappHref(message: string): string | null {
  if (!canSendWhatsApp()) return null
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

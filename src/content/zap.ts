import { perfil } from '@/content/perfil'

const NUMERO = perfil.links.whatsapp.match(/wa\.me\/(\d+)/)?.[1] ?? ''

/** Link do WhatsApp já com a mensagem escrita. */
export const zap = (mensagem: string) => `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensagem)}`

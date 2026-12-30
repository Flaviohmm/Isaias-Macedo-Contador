import { whatsappLink } from '../config.ts'
import { IconeWhatsapp } from './Icones.tsx'

export default function BotaoWhatsapp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed right-5 bottom-5 z-60 grid size-15 place-items-center rounded-full bg-whatsapp text-white animate-pulso transition hover:scale-110 hover:animate-none hover:shadow-[0_10px_28px_rgba(0,0,0,0.25)]"
    >
      <IconeWhatsapp size={30} />
    </a>
  )
}

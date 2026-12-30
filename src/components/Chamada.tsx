import { whatsappLink } from '../config.ts'
import { IconeWhatsapp } from './Icones.tsx'
import { Botao, Container, Revelar } from './ui.tsx'

export default function Chamada() {
  return (
    <section className="py-18">
      <Container>
        <Revelar className="relative isolate flex flex-wrap items-center justify-between gap-7 overflow-hidden rounded-[28px] bg-amarelo px-6 py-10 shadow-[0_24px_60px_rgba(242,194,48,0.35)] md:px-10 md:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-10 -z-10 size-72 animate-bolha rounded-full bg-white/50 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-10 -z-10 size-64 animate-bolha rounded-full bg-[#ff9f1c]/40 blur-3xl [animation-delay:-8s]" />
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2.5 text-azul">
            <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)]">Vamos colocar suas contas em dia?</h2>
            <p className="text-lg">A primeira conversa é gratuita e sem compromisso.</p>
          </div>
          <Botao
            variante="azul"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="w-full justify-center md:w-auto"
          >
            <IconeWhatsapp /> Chamar no WhatsApp
          </Botao>
        </Revelar>
      </Container>
    </section>
  )
}

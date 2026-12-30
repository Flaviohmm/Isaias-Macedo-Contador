import { Container, Revelar, TopoSecao } from './ui.tsx'

const passos = [
  { titulo: 'Me chame no WhatsApp', texto: 'Conte o que você precisa. Respondo pessoalmente e tiro suas dúvidas sem compromisso.' },
  { titulo: 'Receba o orçamento', texto: 'Valor claro e fechado, com a lista exata dos documentos que vou precisar.' },
  { titulo: 'Pronto, está resolvido', texto: 'Eu cuido de todo o processo e te aviso a cada etapa até a conclusão.' },
]

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="relative isolate overflow-hidden border-y border-white/60 bg-linear-to-br from-azul-claro via-white to-[#fff6d6] py-18 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -top-20 right-10 -z-10 size-72 animate-bolha rounded-full bg-amarelo/25 blur-3xl" />
      <Container>
        <TopoSecao rotulo="Como funciona" titulo="Simples, em três passos" />
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
          {passos.map((p, i) => (
            <Revelar as="li" key={p.titulo} atraso={i * 140} className="flex">
              <div className="vidro group flex w-full flex-col gap-2.5 rounded-[20px] p-7 transition duration-300 hover:-translate-y-1">
                <span className="font-serif text-[56px] leading-none text-amarelo drop-shadow-[0_4px_10px_rgba(242,194,48,0.35)] transition-transform duration-300 group-hover:scale-110 origin-left">{i + 1}</span>
                <h3 className="text-xl font-bold text-azul">{p.titulo}</h3>
                <p className="text-suave">{p.texto}</p>
              </div>
            </Revelar>
          ))}
        </ol>
      </Container>
    </section>
  )
}

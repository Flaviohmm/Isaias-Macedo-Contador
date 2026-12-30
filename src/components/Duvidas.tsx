import { Container, Revelar, TopoSecao } from './ui.tsx'

const perguntas = [
  {
    p: 'Atende clientes de outras cidades?',
    r: 'Sim. Quase tudo pode ser feito online, com documentos enviados pelo WhatsApp ou e-mail.',
  },
  {
    p: 'Meu MEI tem DAS atrasado. Dá para resolver?',
    r: 'Dá. Faço o levantamento das pendências, o parcelamento quando possível e deixo o MEI regular antes de qualquer outra mudança.',
  },
  {
    p: 'Quanto custa a declaração de Imposto de Renda?',
    r: 'Depende da complexidade (dependentes, bens, rendas extras). Me mande uma mensagem e passo o valor fechado na hora.',
  },
  {
    p: 'As planilhas de gestão servem para qualquer negócio?',
    r: 'Sim. Monto cada planilha de acordo com a sua rotina, seja comércio, serviço ou prestador autônomo, e ensino como usar.',
  },
]

export default function Duvidas() {
  return (
    <section id="duvidas" className="relative isolate overflow-hidden border-y border-white/60 bg-linear-to-b from-white to-azul-claro py-18 md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-24 -z-10 size-80 animate-bolha rounded-full bg-[#5b8def]/20 blur-3xl" />
      <Container estreito>
        <TopoSecao rotulo="Dúvidas frequentes" titulo="Perguntas que sempre recebo" />
        <div className="flex flex-col gap-3.5">
          {perguntas.map(({ p, r }, i) => (
            <Revelar key={p} atraso={i * 90}>
              <details className="vidro group rounded-2xl px-6 py-5 transition duration-300 open:bg-white/80! hover:bg-white/70!">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-azul">
                  {p}
                  <span aria-hidden="true" className="text-2xl leading-none text-dourado transition duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 animate-entrar text-suave [animation-duration:0.45s]">{r}</p>
              </details>
            </Revelar>
          ))}
        </div>
      </Container>
    </section>
  )
}

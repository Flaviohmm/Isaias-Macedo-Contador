import { config } from '../config.ts'
import { Bolhas, Container, Revelar } from './ui.tsx'
import foto from '../isaias.jpg'

export default function Sobre() {
  return (
    <section id="sobre" className="relative isolate overflow-hidden py-18 md:py-24">
      <Bolhas className="opacity-70" />
      <Container className="flex flex-wrap items-center gap-12">
        <Revelar className="w-full flex-[1_1_100%] md:w-85 md:flex-[0_1_340px]">
        <div className="vidro rounded-[30px] p-2.5 transition duration-500 hover:rotate-[-1.5deg]">
        <img
          src={foto}
          alt={`Retrato de ${config.nome}`}
          loading="lazy"
          className="h-90 w-full rounded-3xl object-cover object-[50%_15%] md:h-100"
        />
        </div>
        </Revelar>
        <Revelar atraso={150} className="vidro flex min-w-0 flex-[1_1_420px] flex-col gap-4 rounded-3xl p-7 md:p-9">
          <span className="text-sm font-extrabold tracking-widest text-dourado uppercase">Sobre</span>
          <h2 className="text-[clamp(2rem,3.6vw,2.8rem)] text-azul">Prazer, sou o {config.nome}</h2>
          <p className="text-lg text-suave">
            Sou contador registrado no CRC {config.crc} e há {config.anosExperiencia} anos ajudo
            empreendedores e famílias a manterem as contas em ordem. Meu jeito de trabalhar é
            próximo: você fala direto comigo, sem atendente e sem enrolação.
          </p>
          <p className="text-lg text-suave">
            Acredito que contabilidade boa é aquela que o cliente entende. Por isso explico cada
            número e entrego planilhas que ajudam você a decidir melhor o futuro do seu negócio.
          </p>
        </Revelar>
      </Container>
    </section>
  )
}

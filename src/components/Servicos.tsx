import type { ComponentType } from 'react'
import { whatsappLink } from '../config.ts'
import {
  IconeDocumento, IconeGrafico, IconeMaleta, IconePessoa, IconePlanilha, IconePredio,
  type IconeProps,
} from './Icones.tsx'
import { Bolhas, Container, Revelar, TopoSecao } from './ui.tsx'

interface Servico {
  Icone: ComponentType<IconeProps>
  titulo: string
  texto: string
  link?: string
  mensagem?: string
  destaque?: boolean
}

const servicos: Servico[] = [
  {
    Icone: IconeDocumento,
    titulo: 'Imposto de Renda',
    texto: 'Declaração de pessoa física e jurídica, retificação, malha fina e restituição. Você envia os documentos, eu cuido do resto.',
  },
  {
    Icone: IconePessoa,
    titulo: 'MEI: abertura e baixa',
    texto: 'Abro seu MEI do jeito certo, faço a declaração anual (DASN), regularizo DAS em atraso e dou baixa quando precisar encerrar.',
  },
  {
    Icone: IconePredio,
    titulo: 'Abertura de empresas',
    texto: 'ME, EPP, LTDA ou SLU: escolho com você o melhor regime tributário e cuido de CNPJ, alvarás e inscrições.',
  },
  {
    Icone: IconeMaleta,
    titulo: 'Baixa de empresas',
    texto: 'Encerramento completo do CNPJ, com regularização de pendências na Receita, Estado e Prefeitura, sem deixar dívidas para trás.',
  },
  {
    Icone: IconePlanilha,
    titulo: 'Planilhas de gestão',
    texto: 'Planilhas sob medida de fluxo de caixa, contas a pagar e receber, estoque e precificação, para você enxergar o lucro real.',
  },
  {
    Icone: IconeGrafico,
    titulo: 'Contabilidade mensal',
    texto: 'Impostos, folha de pagamento e obrigações em dia todo mês, com um contador que atende pelo nome.',
    link: 'Consultar valores →',
    mensagem: 'Olá, Isaias! Quero saber os valores da contabilidade mensal.',
    destaque: true,
  },
]

export default function Servicos() {
  return (
    <section id="servicos" className="relative isolate py-18 md:pt-24 md:pb-20">
      <Bolhas />
      <Container>
        <TopoSecao rotulo="Serviços" titulo="Tudo o que sua empresa precisa, em um só contador" />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-5">
          {servicos.map(({ Icone, titulo, texto, link, mensagem, destaque }, i) => (
            <Revelar key={titulo} atraso={(i % 3) * 110} className="flex">
            <article
              className={`group relative flex w-full flex-col gap-3 overflow-hidden rounded-[18px] p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(19,41,75,0.16)] ${
                destaque
                  ? 'border border-white/10 bg-azul/90 text-white backdrop-blur-xl'
                  : 'vidro'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-amarelo/0 blur-2xl transition duration-500 group-hover:bg-amarelo/30"
              />
              <span
                className={`grid size-12 place-items-center rounded-[14px] text-azul transition duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
                  destaque ? 'bg-amarelo' : 'bg-white/80 shadow-sm'
                }`}
              >
                <Icone />
              </span>
              <h3 className={`text-xl font-bold ${destaque ? 'text-white' : 'text-azul'}`}>{titulo}</h3>
              <p className={destaque ? 'text-claro' : 'text-suave'}>{texto}</p>
              <a
                href={whatsappLink(mensagem ?? `Olá, Isaias! Gostaria de saber mais sobre: ${titulo}.`)}
                target="_blank"
                rel="noreferrer"
                className={`mt-auto pt-1.5 font-extrabold no-underline transition-[letter-spacing] duration-300 hover:tracking-wide ${destaque ? 'text-amarelo' : 'text-azul'}`}
              >
                {link ?? 'Quero saber mais →'}
              </a>
            </article>
            </Revelar>
          ))}
        </div>
      </Container>
    </section>
  )
}

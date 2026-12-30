import { useEffect, useRef, type CSSProperties } from 'react'
import { config, whatsappLink } from '../config.ts'
import { IconeCheck, IconeDocumento, IconePessoa } from './Icones.tsx'
import { Botao, Container } from './ui.tsx'
import foto from '../isaias.jpg'

const atraso = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties

/** Desloca o elemento conforme a posição do mouse (vars --mx/--my vão de -1 a 1). */
const paralaxe = (forca: number) =>
  ({ translate: `calc(var(--mx, 0) * ${forca}px) calc(var(--my, 0) * ${forca}px)` }) as CSSProperties

const provas = [
  `CRC ${config.crc}`,
  `${config.anosExperiencia} anos de experiência`,
  'Atendimento online em todo o Brasil',
]

// Título dividido em partes para entrar palavra por palavra
const titulo: { texto: string; destaque?: boolean }[] = [
  { texto: 'Sua' },
  { texto: 'empresa' },
  { texto: 'em' },
  { texto: 'dia,' },
  { texto: 'sem dor de cabeça', destaque: true },
  { texto: 'com' },
  { texto: 'a' },
  { texto: 'Receita.' },
]

// Partículas que sobem pelo fundo (posições fixas para não mudar a cada render)
const particulas = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 53) % 100}%`,
  size: 3 + (i % 4) * 2,
  duracao: 8 + (i % 5) * 2.5,
  atraso: -((i * 1.7) % 12),
  amarela: i % 3 === 0,
}))

export default function Hero() {
  const secao = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = secao.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let quadro = 0
    const mover = (e: PointerEvent) => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
        el.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
      })
    }
    const sair = () => {
      el.style.setProperty('--mx', '0')
      el.style.setProperty('--my', '0')
    }
    el.addEventListener('pointermove', mover)
    el.addEventListener('pointerleave', sair)
    return () => {
      cancelAnimationFrame(quadro)
      el.removeEventListener('pointermove', mover)
      el.removeEventListener('pointerleave', sair)
    }
  }, [])

  return (
    <section
      ref={secao}
      id="inicio"
      className="relative isolate overflow-hidden bg-azul pt-28 pb-24 text-white md:pt-32 md:pb-28"
    >
      {/* Fundo: bolhas em movimento + paralaxe com o mouse */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-32 transition-[translate] duration-700 ease-out" style={paralaxe(-50)}>
          <div className="size-128 animate-bolha bg-amarelo/25 blur-3xl" />
        </div>
        <div className="absolute top-0 -right-40 transition-[translate] duration-700 ease-out" style={paralaxe(40)}>
          <div className="size-144 animate-bolha-2 bg-[#3f6fd1]/45 blur-3xl" />
        </div>
        <div className="absolute -bottom-40 left-1/3 transition-[translate] duration-700 ease-out" style={paralaxe(-30)}>
          <div className="size-104 animate-bolha bg-[#7aa2ff]/25 blur-3xl [animation-delay:-7s]" />
        </div>
        <div className="absolute top-1/2 left-1/4 transition-[translate] duration-700 ease-out" style={paralaxe(60)}>
          <div className="size-56 animate-bolha-2 bg-amarelo/15 blur-2xl [animation-delay:-4s]" />
        </div>

        {particulas.map((p, i) => (
          <span
            key={i}
            className={`absolute -bottom-4 animate-subir rounded-full ${p.amarela ? 'bg-amarelo/70' : 'bg-white/40'}`}
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duracao}s`,
              animationDelay: `${p.atraso}s`,
            }}
          />
        ))}

        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] bg-size-[22px_22px] mask-[linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <Container className="flex flex-wrap items-center gap-14">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-5.5">
          <span className="vidro-escuro animate-entrar flex items-center gap-2 self-start rounded-full px-3.5 py-2 text-sm font-bold text-amarelo">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-amarelo/70" />
              <span className="relative size-2 rounded-full bg-amarelo" />
            </span>
            Contabilidade para MEI, pequenas empresas e pessoa física
          </span>

          <h1 className="text-[clamp(2.4rem,5vw,3.9rem)]" aria-label="Sua empresa em dia, sem dor de cabeça com a Receita.">
            {titulo.map((parte, i) => (
              <span key={i} aria-hidden="true">
                <span className="inline-block animate-palavra" style={atraso(150 + i * 90)}>
                  {parte.destaque ? (
                    <span className="animate-brilho bg-[linear-gradient(90deg,#fff_0%,#f2c230_25%,#fff_50%,#f2c230_75%,#fff_100%)] bg-size-[200%_100%] bg-clip-text text-transparent">
                      {parte.texto}
                    </span>
                  ) : (
                    parte.texto
                  )}
                </span>{' '}
              </span>
            ))}
          </h1>

          <p className="animate-entrar max-w-140 text-[19px] text-claro" style={atraso(900)}>
            Imposto de renda, abertura e baixa de MEI e empresas, e planilhas de gestão feitas sob
            medida. Atendimento direto com o contador, pelo WhatsApp ou presencial.
          </p>
          <div className="animate-entrar mt-1.5 flex flex-wrap gap-3.5" style={atraso(1050)}>
            <Botao href={whatsappLink()} target="_blank" rel="noreferrer" className="relative overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-reflexo bg-linear-to-r from-transparent via-white/60 to-transparent"
              />
              <span className="relative">Pedir orçamento grátis</span>
            </Botao>
            <Botao variante="contorno" href="#servicos" className="backdrop-blur-md">
              Ver serviços
            </Botao>
          </div>
          <ul className="mt-3.5 flex flex-wrap gap-x-7 gap-y-3 text-[15px] text-claro">
            {provas.map((p, i) => (
              <li key={p} className="flex animate-entrar items-center gap-2" style={atraso(1200 + i * 120)}>
                <IconeCheck className="text-amarelo" /> {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-entrar relative min-w-0 flex-[1_1_380px]" style={atraso(400)}>
          {/* Anel girando atrás da foto */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 animate-girar rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(242,194,48,0.5),transparent_40%,rgba(91,141,239,0.5),transparent_75%)] blur-2xl"
          />

          <div className="transition-transform duration-500 ease-out transform-[perspective(1000px)_rotateY(calc(var(--mx,0)*6deg))_rotateX(calc(var(--my,0)*-6deg))]">
            <div className="group rounded-[28px] bg-linear-to-br from-amarelo via-amarelo to-[#ffe08a] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              <img
                src={foto}
                alt={`${config.nome}, contador, em seu escritório`}
                className="h-85 w-full rounded-[20px] object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.02] md:h-110"
              />
            </div>
          </div>

          {/* Cards de vidro flutuando */}
          <div className="absolute -bottom-7 left-3 animate-entrar md:-left-3" style={atraso(900)}>
            <div className="vidro flex animate-flutuar flex-col rounded-2xl bg-white/75! px-5 py-4 text-azul">
              <strong className="text-[26px] leading-tight">{config.clientesAtendidos}</strong>
              <span className="text-sm text-suave">clientes atendidos</span>
            </div>
          </div>
          <div className="absolute top-6 right-3 animate-entrar md:-right-5" style={atraso(1100)}>
            <div className="vidro-escuro flex animate-flutuar items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-bold [animation-delay:-2s]">
              <span className="grid size-8 place-items-center rounded-lg bg-amarelo text-azul">
                <IconeDocumento size={18} />
              </span>
              IR entregue
            </div>
          </div>
          <div className="absolute top-1/2 -right-1 hidden animate-entrar sm:block md:-right-8" style={atraso(1300)}>
            <div className="vidro-escuro flex animate-flutuar items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-bold [animation-delay:-4s]">
              <span className="grid size-8 place-items-center rounded-lg bg-whatsapp text-white">
                <IconePessoa size={18} />
              </span>
              MEI em dia
            </div>
          </div>
        </div>
      </Container>

      {/* Indicador de rolagem */}
      <a
        href="#servicos"
        aria-label="Rolar para os serviços"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 animate-entrar md:block"
        style={atraso(1600)}
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-white/40 pt-2">
          <span className="h-2 w-1 animate-seta rounded-full bg-amarelo" />
        </span>
      </a>
    </section>
  )
}

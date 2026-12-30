import { useEffect, useRef, type AnchorHTMLAttributes, type CSSProperties, type ElementType, type ReactNode } from 'react'

type Variante = 'amarelo' | 'contorno' | 'azul'

const variantes: Record<Variante, string> = {
  amarelo: 'bg-amarelo text-azul hover:shadow-[0_10px_24px_rgba(242,194,48,0.35)]',
  contorno: 'border-[1.5px] border-white/40 text-white hover:bg-white/10',
  azul: 'bg-azul text-white hover:shadow-[0_10px_24px_rgba(19,41,75,0.3)]',
}

interface BotaoProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variante?: Variante
  pequeno?: boolean
  children: ReactNode
}

export function Botao({ variante = 'amarelo', pequeno = false, className = '', children, ...rest }: BotaoProps) {
  const tamanho = pequeno
    ? 'min-h-11 rounded-full px-[18px] py-[11px] text-[15px]'
    : 'min-h-12 rounded-xl px-[26px] py-4 text-[17px]'
  return (
    <a
      className={`inline-flex items-center gap-2.5 font-extrabold no-underline transition duration-150 hover:-translate-y-0.5 ${tamanho} ${variantes[variante]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}

export function Container({ children, estreito = false, className = '' }: { children: ReactNode; estreito?: boolean; className?: string }) {
  return (
    <div className={`mx-auto px-6 ${estreito ? 'max-w-205' : 'max-w-295'} ${className}`}>
      {children}
    </div>
  )
}

export function TopoSecao({ rotulo, titulo }: { rotulo: string; titulo: string }) {
  return (
    <Revelar className="mb-10 flex max-w-170 flex-col gap-2.5">
      <span className="text-sm font-extrabold tracking-widest text-dourado uppercase">{rotulo}</span>
      <h2 className="text-[clamp(2rem,3.6vw,2.8rem)] text-azul">{titulo}</h2>
    </Revelar>
  )
}

/** Faz o conteúdo surgir suavemente quando entra na tela. */
export function Revelar({
  as: Tag = 'div',
  atraso = 0,
  className = '',
  children,
}: {
  as?: ElementType
  atraso?: number
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('visivel')
          obs.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`revelar ${className}`} style={{ '--atraso': `${atraso}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

/** Manchas de cor desfocadas e animadas, para dar profundidade ao vidro. */
export function Bolhas({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="absolute -top-24 -left-20 size-96 animate-bolha rounded-full bg-amarelo/30 blur-3xl" />
      <div className="absolute top-1/3 -right-24 size-112 animate-bolha rounded-full bg-[#5b8def]/25 blur-3xl [animation-delay:-6s]" />
      <div className="absolute -bottom-32 left-1/3 size-80 animate-bolha rounded-full bg-azul/20 blur-3xl [animation-delay:-12s]" />
    </div>
  )
}

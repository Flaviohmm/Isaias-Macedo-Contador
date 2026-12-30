import { config, whatsappLink } from '../config.ts'
import { Container } from './ui.tsx'

const linkClasse = 'text-[#c9d3e6] no-underline hover:text-amarelo'

export default function Rodape() {
  return (
    <footer className="bg-azul-escuro pt-12 pb-24 text-[15px] text-[#c9d3e6]">
      <Container>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-7 [&>div]:flex [&>div]:flex-col [&>div]:gap-1.5">
          <div>
            <strong className="text-lg text-white">{config.nome} {config.titulo}</strong>
            <span>CRC {config.crc}</span>
          </div>
          <div>
            <strong className="text-white">Contato</strong>
            <a className={linkClasse} href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp: {config.whatsappExibicao}
            </a>
            <a className={linkClasse} href={`mailto:${config.email}`}>E-mail: {config.email}</a>
          </div>
          <div>
            <strong className="text-white">Endereço</strong>
            <span>{config.endereco}</span>
            <span>{config.cidade}</span>
          </div>
          <div>
            <strong className="text-white">Redes</strong>
            <a className={linkClasse} href={config.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a className={linkClasse} href={config.googleMeuNegocio} target="_blank" rel="noreferrer">Google Meu Negócio</a>
          </div>
        </div>
        <p className="mt-7 border-t border-white/10 pt-5 text-sm">
          © {new Date().getFullYear()} {config.nome} {config.titulo}. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  )
}

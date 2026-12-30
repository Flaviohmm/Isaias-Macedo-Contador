import { useState } from 'react'
import { config, whatsappLink } from '../config.ts'
import { IconeFechar, IconeMenu, IconeWhatsapp } from './Icones.tsx'
import { Botao } from './ui.tsx'
import logo from '../logo.png'

const links = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const

export default function Header() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 text-white sm:px-6">
      <nav aria-label="Menu principal" className="vidro-denso mx-auto max-w-6xl rounded-[1.75rem] p-2">
        <div className="flex items-center justify-between gap-4">
          <a href="#inicio" className="flex h-11 shrink-0 items-center rounded-full bg-white px-4">
            <img src={logo} alt={`${config.nome} ${config.titulo}`} width={2048} height={768} className="h-10 w-auto" />
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2.5 font-semibold text-white no-underline transition-colors hover:bg-white/15"
              >
                {l.label}
              </a>
            ))}
            <Botao pequeno href={whatsappLink()} target="_blank" rel="noreferrer" className="ml-2">
              <IconeWhatsapp size={18} /> Falar no WhatsApp
            </Botao>
          </div>

          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/15 lg:hidden"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={aberto}
            aria-controls="menu-celular"
            onClick={() => setAberto(!aberto)}
          >
            {aberto ? <IconeFechar size={24} /> : <IconeMenu size={24} />}
          </button>
        </div>

        {/* A altura anima de 0fr a 1fr; "invisible" tira os links do teclado quando fechado. */}
        <div
          id="menu-celular"
          className={`grid transition-all duration-300 ease-out lg:hidden ${
            aberto ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="grid px-3 pt-2 pb-2">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setAberto(false)}
                  className="border-t border-white/15 py-3.5 text-lg font-semibold text-white no-underline"
                >
                  {l.label}
                </a>
              ))}
              <Botao
                pequeno
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                onClick={() => setAberto(false)}
                className="mt-2 justify-center"
              >
                <IconeWhatsapp size={18} /> Falar no WhatsApp
              </Botao>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

// ==========================================================
//  DADOS DO ESCRITÓRIO — edite aqui e o site inteiro atualiza
// ==========================================================
export interface Config {
  nome: string
  titulo: string
  crc: string
  anosExperiencia: string
  clientesAtendidos: string
  /** Somente números, com DDI 55 + DDD. Ex.: '5584999999999' */
  whatsapp: string
  whatsappExibicao: string
  mensagemWhatsapp: string
  email: string
  endereco: string
  cidade: string
  instagram: string
  googleMeuNegocio: string
}

export const config: Config = {
  nome: 'Isaias Macedo',
  titulo: 'Contador',
  crc: '5675 RN',
  anosExperiencia: '30',
  clientesAtendidos: '[+500]',

  whatsapp: '+5584991576963',
  whatsappExibicao: '(84) 99157-6963',
  mensagemWhatsapp: 'Olá, Isaias! Vim pelo site e gostaria de um orçamento.',

  email: 'isaiasmacedocontador@gmail.com',
  endereco: 'Rua Lafayete Lamartine, 1876, Candelária',
  cidade: 'Natal - RN',
  instagram: 'https://instagram.com/isaias_macedo_10',
  googleMeuNegocio: 'https://share.google/GVAqSCjso3DQU71rU',
}

export const whatsappLink = (texto: string = config.mensagemWhatsapp): string =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(texto)}`

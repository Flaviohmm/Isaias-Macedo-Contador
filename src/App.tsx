import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import Servicos from './components/Servicos.tsx'
import ComoFunciona from './components/ComoFunciona.tsx'
import Sobre from './components/Sobre.tsx'
import Duvidas from './components/Duvidas.tsx'
import Chamada from './components/Chamada.tsx'
import Rodape from './components/Rodape.tsx'
import BotaoWhatsapp from './components/BotaoWhatsapp.tsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicos />
        <ComoFunciona />
        <Sobre />
        <Duvidas />
        <Chamada />
      </main>
      <Rodape />
      <BotaoWhatsapp />
    </>
  )
}

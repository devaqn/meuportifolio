import Navbar from '@/components/Navbar'
import Abertura from '@/components/Abertura'
import { useAbertura } from '@/hooks/useAbertura'
import Hero from '@/components/Hero'
import Sites from '@/components/Sites'
import About from '@/components/About'
import Work from '@/components/Work'
import Evidence from '@/components/Evidence'
import Offer from '@/components/Offer'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import GengarCanto from '@/components/GengarCanto'

const Index = () => {
  const { abrindo, entrou, vez, revelar, fechar } = useAbertura()

  return (
  <>
    {abrindo ? <Abertura key={vez} onRevelar={revelar} onFim={fechar} /> : null}
    <a
      href="#sobre"
      className="sr-only fixed left-4 top-4 z-[70] rounded-md bg-foreground px-4 py-2 text-sm font-semibold text-background focus:not-sr-only"
    >
      Pular para o conteúdo
    </a>
    <Navbar />
    <main>
      <div id="inicio">
        <Hero entrar={entrou} />
      </div>
      <Sites />
      <Offer />
      <About />
      <Work />
      <Evidence />
      <Contact />
    </main>
    <Footer />
    <GengarCanto desde="sites" />
  </>
  )
}

export default Index

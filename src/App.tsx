import { I18nProvider } from './i18n/I18nProvider'
import { useChameleon } from './hooks/useChameleon'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Install from './components/Install'
import Projects from './components/Projects'
import Footer from './components/Footer'

function Page() {
  useChameleon()

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <HowItWorks />
        <Install />
        <Projects />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <Page />
    </I18nProvider>
  )
}

import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Advantages from './components/sections/Advantages.jsx'
import Services from './components/sections/Services.jsx'
import AboutProjects from './components/sections/AboutProjects.jsx'
import ContactCta from './components/sections/ContactCta.jsx'
import Footer from './components/Footer.jsx'
import ConsultationModal from './components/ConsultationModal.jsx'

export default function App() {
  const [consultOpen, setConsultOpen] = useState(false)
  const openConsult = () => setConsultOpen(true)
  const closeConsult = () => setConsultOpen(false)

  return (
    <>
      <a className="skip-link" href="#services">
        رفتن به محتوای اصلی
      </a>
      <Header />
      <main>
        <Hero onConsult={openConsult} />
        <Advantages />
        <Services onConsult={openConsult} />
        <AboutProjects />
        <ContactCta onConsult={openConsult} />
      </main>
      <Footer />
      <ConsultationModal open={consultOpen} onClose={closeConsult} />
    </>
  )
}

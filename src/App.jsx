import { useState } from 'react'
import Header from './components/Header.jsx'
import Stage from './components/Stage.jsx'
import Advantages from './components/sections/Advantages.jsx'
import Services from './components/sections/Services.jsx'
import AboutProjects from './components/sections/AboutProjects.jsx'
import BlogTeaser from './components/sections/BlogTeaser.jsx'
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
      <Header onConsult={openConsult} />
      <main>
        <Stage onConsult={openConsult} />
        <Advantages />
        <Services onConsult={openConsult} />
        <AboutProjects />
        <BlogTeaser />
        <ContactCta onConsult={openConsult} />
      </main>
      <Footer onConsult={openConsult} />
      <ConsultationModal open={consultOpen} onClose={closeConsult} />
    </>
  )
}

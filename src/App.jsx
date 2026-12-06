import TopBar from './components/TopBar.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TrustIndicators from './components/TrustIndicators.jsx';
import AboutSection from './components/AboutSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <TrustIndicators />
        <AboutSection />
        <ServicesSection />
      </main>
      <Footer />
    </>
  );
}

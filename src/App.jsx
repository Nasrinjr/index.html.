import TopBar from "./components/TopBar";
import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import About from "./components/About";
import Services from "./components/Services";
import SiteFooter from "./components/SiteFooter";

export default function App() {
  return (
    <>
      <TopBar />
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
      </main>
      <SiteFooter />
    </>
  );
}

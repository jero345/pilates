import { useScrollReveal } from "./hooks/useScrollReveal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Classes from "./components/Classes";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import CTAFinal from "./components/CTAFinal";
import Footer from "./components/Footer";

function App() {
  useScrollReveal();

  return (
    <div className="bg-cream min-h-screen overflow-x-hidden">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Classes />
        <Experience />
        <Testimonials />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
}

export default App;
